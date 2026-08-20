import re
import json

images = {
    1: 'file:///C:/Users/parva/.gemini/antigravity-ide/brain/00e6ab62-df54-4e69-8d49-64a83e04e4c8/dancing_girl_indus_1787240295911.jpg',
    2: 'file:///C:/Users/parva/.gemini/antigravity-ide/brain/00e6ab62-df54-4e69-8d49-64a83e04e4c8/priest_king_indus_1787240317359.jpg',
    3: 'file:///C:/Users/parva/.gemini/antigravity-ide/brain/00e6ab62-df54-4e69-8d49-64a83e04e4c8/lion_capital_ashoka_1787240360969.jpg',
    4: 'file:///C:/Users/parva/.gemini/antigravity-ide/brain/00e6ab62-df54-4e69-8d49-64a83e04e4c8/ashoka_pillar_vaishali_1787240439287.jpg',
    5: 'file:///C:/Users/parva/.gemini/antigravity-ide/brain/00e6ab62-df54-4e69-8d49-64a83e04e4c8/buddha_sarnath_1787240469725.jpg',
    6: 'file:///C:/Users/parva/.gemini/antigravity-ide/brain/00e6ab62-df54-4e69-8d49-64a83e04e4c8/gupta_temple_sculpture_1787240769266.jpg',
    7: 'file:///C:/Users/parva/.gemini/antigravity-ide/brain/00e6ab62-df54-4e69-8d49-64a83e04e4c8/nataraja_bronze_1787240830759.jpg',
    8: 'file:///C:/Users/parva/.gemini/antigravity-ide/brain/00e6ab62-df54-4e69-8d49-64a83e04e4c8/chola_temple_sculpture_1787240846900.jpg',
    9: 'file:///C:/Users/parva/.gemini/antigravity-ide/brain/00e6ab62-df54-4e69-8d49-64a83e04e4c8/mughal_miniature_1787241019399.jpg',
    10: 'file:///C:/Users/parva/.gemini/antigravity-ide/brain/00e6ab62-df54-4e69-8d49-64a83e04e4c8/mughal_portrait_1787241035163.jpg',
    11: 'file:///C:/Users/parva/.gemini/antigravity-ide/brain/00e6ab62-df54-4e69-8d49-64a83e04e4c8/rajput_miniature_1787241053236.jpg',
    12: 'file:///C:/Users/parva/.gemini/antigravity-ide/brain/00e6ab62-df54-4e69-8d49-64a83e04e4c8/krishna_radha_painting_1787241076320.jpg',
    13: 'file:///C:/Users/parva/.gemini/antigravity-ide/brain/00e6ab62-df54-4e69-8d49-64a83e04e4c8/bharat_mata_1787241199459.jpg'
}

with open('C:/Users/parva/.gemini/antigravity-ide/scratch/indian-art-timeline/script.js', 'r', encoding='utf-8') as f:
    lines = f.readlines()

new_lines = []
current_id = None
for line in lines:
    id_match = re.search(r"id:\s*(\d+)", line)
    if id_match:
        current_id = int(id_match.group(1))
    
    if "gradient:" in line and "pattern:" in line and current_id in images:
        line = line.replace("\n", f", image: '{images[current_id]}'\n")
    new_lines.append(line)

with open('C:/Users/parva/.gemini/antigravity-ide/scratch/indian-art-timeline/script.js', 'w', encoding='utf-8') as f:
    f.writelines(new_lines)
print("Updated script.js")
