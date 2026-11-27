# The Museum of Our Love ❤️

A small interactive 3D proposal experience built with HTML, CSS, JavaScript and Three.js.

## Run it

Because this project loads 3D modules and local photos, run it through a local web server:

### Easy option: VS Code
1. Extract the ZIP.
2. Open the `museum_of_our_love` folder in Visual Studio Code.
3. Install the **Live Server** extension if you do not already have it.
4. Right-click `index.html` and choose **Open with Live Server**.

### Alternative: Python
Open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

Internet access is required for the Three.js CDN import and Google Fonts.

## Add your photographs

Open `assets/photos/`. Replace the placeholder instructions with your own images, keeping these filenames:

- photo1.jpg
- photo2.jpg
- photo3.jpg
- photo4.jpg
- photo5.jpg
- photo6.jpg
- photo7.jpg
- photo8.jpg

You can use PNG or WebP too, but then update the matching filename in `script.js`.

To edit captions, open `script.js` and edit the `PHOTO_CONFIG` array near the top.

If a photo is missing, the gallery shows a clear “YOUR PHOTO HERE” placeholder.

## Controls

- W / A / S / D or arrow keys: move Yvone's avatar.
- Drag the mouse: rotate the camera.
- Mobile: use the on-screen directional pad.
- The avatar must visit each framed memory; then return close to Hanzallah to trigger the proposal.

## Notes

- The two NPCs are procedural stylized 3D avatars made from Three.js shapes, so this project does not require downloading external character models.
- The final lift-and-spin is a stylized animation, not motion-captured human animation.
- The sound toggle creates a quiet synthesized ambient tone. You can replace this with a licensed music file if you wish.
- For best results, use a modern desktop browser with WebGL enabled.
