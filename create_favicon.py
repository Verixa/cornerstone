from PIL import Image
import os

# Load the icon logo
logo_path = 'assets/logos/just_icon.png'
output_path = 'assets/favicon.ico'

# Open the image
img = Image.open(logo_path)

# Convert to RGBA to ensure transparency support
img = img.convert('RGBA')

# Get the image data
data = img.getdata()

# Make white background transparent (if needed)
new_data = []
for item in data:
    # Change all white (also shades of whites) pixels to transparent
    if item[0] > 250 and item[1] > 250 and item[2] > 250:
        new_data.append((255, 255, 255, 0))  # Transparent
    else:
        new_data.append(item)

img.putdata(new_data)

# Create multiple sizes for the favicon (16x16, 32x32, 48x48)
icon_sizes = [(16, 16), (32, 32), (48, 48)]

# Save as ICO with multiple sizes
img.save(output_path, format='ICO', sizes=icon_sizes)

print(f"✓ Favicon created successfully: {output_path}")
print(f"  Sizes included: {', '.join([f'{w}x{h}' for w, h in icon_sizes])}")
print(f"  Background made transparent")
