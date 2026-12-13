# Convertit les JPG de place/ en .webp allégés (max 1200px de large).
# Ne touche à aucun fichier .webp existant et ne supprime pas les JPG.
# Usage : python optimiser.py (à lancer dans le dossier yurei, nécessite : pip install pillow)
import os
from PIL import Image, ImageOps

MAX_LARGEUR = 1200

for racine, _, fichiers in os.walk("place"):
    for f in fichiers:
        nom, ext = os.path.splitext(f)
        if ext.lower() in (".jpg", ".jpeg"):
            chemin_src = os.path.join(racine, f)
            chemin_dst = os.path.join(racine, nom + ".webp")
            with Image.open(chemin_src) as im:
                im = ImageOps.exif_transpose(im)
                if im.width > MAX_LARGEUR:
                    ratio = MAX_LARGEUR / im.width
                    im = im.resize((MAX_LARGEUR, int(im.height * ratio)), Image.Resampling.LANCZOS)
                im.save(chemin_dst, "WEBP", quality=88, method=6)
            print("JPG -> WebP :", chemin_dst)