import numpy as np
from PIL import Image, ImageFilter
from collections import deque

def process_image():
    img = Image.open('robotic_girl.jpg').convert('RGBA')
    w, h = img.size
    arr = np.array(img)

    # 1. Connected-component flood fill from the outer boundary
    visited = np.zeros((h, w), dtype=bool)
    bg_mask = np.zeros((h, w), dtype=bool)

    queue = deque()
    # Add top, bottom, left, right edges (excluding bottom edge where her body cuts off)
    for x in range(w):
        queue.append((0, x))
    for y in range(h):
        queue.append((y, 0))
        queue.append((y, w - 1))

    # Threshold for dark background: RGB <= 24
    while queue:
        y, x = queue.popleft()
        if visited[y, x]:
            continue
        visited[y, x] = True
        
        r, g, b, _ = arr[y, x]
        # Check if background black
        if int(r) <= 24 and int(g) <= 24 and int(b) <= 24:
            bg_mask[y, x] = True
            for dy, dx in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                ny, nx = y + dy, x + dx
                if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx]:
                    nr, ng, nb, _ = arr[ny, nx]
                    if int(nr) <= 28 and int(ng) <= 28 and int(nb) <= 28:
                        queue.append((ny, nx))

    # Create alpha channel: 0 for bg, 255 for foreground
    alpha_arr = np.where(bg_mask, 0, 255).astype(np.uint8)
    alpha_img = Image.fromarray(alpha_arr, mode='L')

    # Feather alpha edge slightly (1px blur) to prevent jagged cutout
    feathered_alpha = alpha_img.filter(ImageFilter.GaussianBlur(radius=1.2))
    
    # Apply feathered alpha
    img.putalpha(feathered_alpha)

    # Also crop bottom slightly if needed or keep full height
    img.save('robotic_girl.png', 'PNG')
    print('Saved robotic_girl.png with size:', img.size)

if __name__ == '__main__':
    process_image()
