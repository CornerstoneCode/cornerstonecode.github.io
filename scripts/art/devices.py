"""Photoreal laptop and phone for the Drawn to fit still."""

import math
import bpy
from mathutils import Vector

INK = (0.006995, 0.005605, 0.004777, 1)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 24
scene.cycles.use_adaptive_sampling = True
scene.cycles.use_denoising = True
scene.cycles.denoiser = "OPENIMAGEDENOISE"
scene.cycles.max_bounces = 6
scene.cycles.glossy_bounces = 4
scene.render.resolution_x = 1920
scene.render.resolution_y = 1200
scene.render.film_transparent = False
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.view_settings.exposure = 0.15
scene.render.filepath = "/tmp/art-shots/devices.png"
scene.render.image_settings.file_format = "PNG"
scene.render.dither_intensity = 0

world = bpy.data.worlds.new("World")
scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.012, 0.011, 0.01, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.4


def metal(name, color, rough):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Metallic"].default_value = 1.0
    bsdf.inputs["Roughness"].default_value = rough
    return mat


def plastic(name, color, rough):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = rough
    return mat


def screen_mat(name, path, strength=3.2):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    emis = nt.nodes.new("ShaderNodeEmission")
    tex = nt.nodes.new("ShaderNodeTexImage")
    image = bpy.data.images.load(path)
    image.colorspace_settings.name = "sRGB"
    tex.image = image
    tex.interpolation = "Smart"
    emis.inputs["Strength"].default_value = strength
    nt.links.new(tex.outputs["Color"], emis.inputs["Color"])
    nt.links.new(emis.outputs["Emission"], out.inputs["Surface"])
    return mat


aluminum = metal("Aluminum", (0.07, 0.07, 0.075), 0.48)
keys = plastic("Keys", (0.035, 0.033, 0.031), 0.55)
floor_mat = plastic("Floor", (0.015, 0.013, 0.012), 0.22)
floor_mat.node_tree.nodes["Principled BSDF"].inputs["Coat Weight"].default_value = 0.15
laptop_screen = screen_mat("LaptopScreen", "/tmp/art-shots/laptop-ui.png", 2.8)
phone_screen = screen_mat("PhoneScreen", "/tmp/art-shots/phone-ui.png", 2.8)


def cube(name, dims, loc, rot=(0, 0, 0), mat=None, bevel=0.0015):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel:
        mod = obj.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel
        mod.segments = 3
        mod.limit_method = "ANGLE"
    if mat:
        obj.data.materials.append(mat)
    return obj


# Floor
floor = cube("Floor", (4.0, 4.0, 0.02), (0, 0, -0.01), mat=floor_mat, bevel=0)
# Chassis
base = cube("Base", (0.36, 0.25, 0.014), (0, -0.02, 0.012), mat=aluminum, bevel=0.002)
deck = cube("Deck", (0.33, 0.16, 0.002), (0, -0.03, 0.019), mat=keys, bevel=0.0004)
for row in range(4):
    for col in range(13):
        wide = col == 6 and row == 3
        width = 0.034 if wide else 0.016
        x = -0.145 + col * 0.022 + (0.008 if wide else 0)
        if wide and col > 6:
            continue
        cube(
            f"Key_{row}_{col}",
            (width, 0.014, 0.003),
            (x, 0.02 - row * 0.018, 0.022),
            mat=keys,
            bevel=0.0004,
        )
cube("Track", (0.09, 0.055, 0.001), (0, -0.09, 0.0205), mat=aluminum, bevel=0.0006)

# Lid hinged on its lower edge. Local +Z runs up the screen. Open ~20° past vertical.
hinge = bpy.data.objects.new("Hinge", None)
bpy.context.collection.objects.link(hinge)
hinge.location = (0, 0.104, 0.02)
hinge.rotation_euler = (math.radians(-18), 0, 0)
lid = cube("Lid", (0.36, 0.008, 0.24), (0, 0, 0.12), mat=aluminum, bevel=0.0014)
lid.parent = hinge
bpy.ops.mesh.primitive_plane_add(rotation=(math.radians(90), 0, 0))
screen = bpy.context.active_object
screen.name = "LaptopScreen"
screen.scale = (0.166, 0.104, 1)
screen.data.materials.append(laptop_screen)
screen.parent = hinge
screen.location = (0, -0.006, 0.12)
screen.rotation_euler = (math.radians(90), 0, 0)

# Phone: body faces the camera, screen is a portrait plane.
phone = cube("Phone", (0.074, 0.007, 0.158), (0.30, -0.08, 0.1), rot=(math.radians(8), 0, math.radians(4)), mat=aluminum, bevel=0.0035)
bpy.ops.mesh.primitive_plane_add(location=(0, -0.0042, 0), rotation=(math.radians(90), 0, 0))
phone_glass = bpy.context.active_object
phone_glass.name = "PhoneScreen"
phone_glass.dimensions = (0.064, 0.138, 0)
phone_glass.data.materials.append(phone_screen)
phone_glass.parent = phone

def area(name, energy, size, size_y, loc, rot, color=(1, 0.97, 0.94)):
    data = bpy.data.lights.new(name, "AREA")
    data.energy = energy
    data.color = color
    data.shape = "RECTANGLE"
    data.size = size
    data.size_y = size_y
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = rot
    return obj

area("Key", 90, 1.6, 1.0, (-0.7, -1.2, 0.9), (math.radians(58), 0, math.radians(-20)))
area("Rim", 40, 1.1, 0.25, (0.2, 0.9, 0.55), (math.radians(115), 0, math.radians(10)), (0.8, 0.86, 1))
area("Warm", 6, 0.5, 0.12, (0.02, -0.15, 0.04), (math.radians(75), 0, 0), (1, 0.7, 0.4))

target = bpy.data.objects.new("Target", None)
bpy.context.collection.objects.link(target)
target.location = (0.06, 0.0, 0.11)
cam_data = bpy.data.cameras.new("Cam")
cam_data.lens = 52
cam = bpy.data.objects.new("Cam", cam_data)
bpy.context.collection.objects.link(cam)
cam.location = (0.55, -0.72, 0.34)
scene.camera = cam
track = cam.constraints.new("TRACK_TO")
track.target = target
track.track_axis = "TRACK_NEGATIVE_Z"
track.up_axis = "UP_Y"

bpy.ops.render.render(write_still=True)
