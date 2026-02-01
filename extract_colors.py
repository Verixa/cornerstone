from PIL import Image
import numpy as np
from collections import Counter

def get_dominant_colors(image_path, num_colors=5):
    img = Image.open(image_path)
    img = img.convert('RGB')
    
    # Resize for faster processing
    img = img.resize((150, 150))
    
    # Get all pixels
    pixels = list(img.getdata())
    
    # Filter out very light colors (likely background)
    filtered_pixels = [p for p in pixels if sum(p) < 700]
    
    if not filtered_pixels:
        filtered_pixels = pixels
    
    # Count occurrences
    pixel_counter = Counter(filtered_pixels)
    
    # Get most common colors
    most_common = pixel_counter.most_common(num_colors)
    
    return most_common

def rgb_to_hex(rgb):
    return '#{:02x}{:02x}{:02x}'.format(rgb[0], rgb[1], rgb[2])

logos = [
    'assets/logos/horizontal-1.png',
    'assets/logos/horizontal-2.png',
    'assets/logos/vertical-1.png',
    'assets/logos/vertical-2.png'
]

all_colors = {}

for logo in logos:
    print(f"\n{logo}:")
    colors = get_dominant_colors(logo, 5)
    for color, count in colors:
        hex_color = rgb_to_hex(color)
        print(f"  RGB{color} -> {hex_color} (appears {count} times)")
        if hex_color not in all_colors:
            all_colors[hex_color] = 0
        all_colors[hex_color] += count

print("\n" + "="*50)
print("MOST COMMON COLORS ACROSS ALL LOGOS:")
print("="*50)
sorted_colors = sorted(all_colors.items(), key=lambda x: x[1], reverse=True)
for i, (color, count) in enumerate(sorted_colors[:8], 1):
    print(f"{i}. {color} (total: {count})")
