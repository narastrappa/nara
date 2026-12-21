import os, cairosvg, json
OUT="/mnt/project-files/site-nara/icones"
pet=''.join(f'<ellipse cx="32" cy="18.5" rx="3.6" ry="6" transform="rotate({a} 32 32)" stroke="W"/>' for a in range(0,360,45))
G={
"pcd-cadeirante":'<circle cx="34" cy="15" r="3.5" fill="A"/><path d="M33 21L30 33H40L44 44M31 26H39" stroke="W"/><path d="M24 30.5A10.5 10.5 0 1 0 37.5 44" stroke="W"/>',
"deficiencia-visual":'<path d="M14 32C20 22 44 22 50 32C44 42 20 42 14 32Z" stroke="W"/><circle cx="32" cy="32" r="4" stroke="W"/><path d="M18 46L46 18" stroke="A"/>',
"pessoa-com-bengala":'<circle cx="30" cy="15" r="3.5" fill="W"/><path d="M30 21L29 34L25 47M29 34L34 47M30 24L37 31" stroke="W"/><path d="M37 31L44 48" stroke="A"/>',
"deficiencia-auditiva":'<path d="M24 26A9 9 0 1 1 40 31C40 36 35 37 34 41C33 45 30 47 27 45M29 27A4 4 0 0 1 36 28" stroke="W"/><path d="M17 46L47 17" stroke="A"/>',
"libras":'<rect x="22" y="30" width="18" height="16" rx="6" stroke="W"/><path d="M25 30V19M30 30V16M35 30V17M40 33V22M22 37L16 31" stroke="W"/><path d="M45 15L49 12M47 21L52 20" stroke="A"/>',
"braille":'<circle cx="26" cy="20" r="4" fill="A"/><circle cx="26" cy="32" r="4" fill="A"/><circle cx="38" cy="20" r="4" fill="A"/><circle cx="38" cy="32" r="3.5" stroke="W"/><circle cx="26" cy="44" r="3.5" stroke="W"/><circle cx="38" cy="44" r="3.5" stroke="W"/>',
"audiodescricao":'<path d="M12 44L18 22L24 44M14.5 37H21.5M29 22V44H32C38 44 41 39 41 33C41 27 38 22 32 22Z" stroke="W"/><path d="M46 27Q49 33 46 39M51 23Q56 33 51 43" stroke="A"/>',
"legenda-cc":'<rect x="13" y="18" width="38" height="28" rx="6" stroke="W"/><path d="M29 27A6 6 0 1 0 29 37M43 27A6 6 0 1 0 43 37" stroke="A"/>',
"autismo":'<path d="M32 32C27 24 16 24 16 32C16 40 27 40 32 32" stroke="W"/><path d="M32 32C37 24 48 24 48 32C48 40 37 40 32 32" stroke="A"/>',
"neurodiversidade":'<path d="M32 18C28 14 20 16 20 22C15 24 15 31 18 33C15 37 18 43 23 43C25 47 31 47 32 44V18M24 28C27 28 28 31 27 34" stroke="W"/><path d="M32 18C36 14 44 16 44 22C49 24 49 31 46 33C49 37 46 43 41 43C39 47 33 47 32 44M40 28C37 28 36 31 37 34" stroke="A"/>',
"girassol-deficiencias-ocultas":pet+'<circle cx="32" cy="32" r="6" fill="A"/>',
"abafador-de-ruido":'<path d="M17 38V32A15 15 0 0 1 47 32V38" stroke="W"/><rect x="14" y="36" width="8" height="12" rx="3" stroke="A"/><rect x="42" y="36" width="8" height="12" rx="3" stroke="A"/>',
"comunicacao-alternativa":'<path d="M16 20H48A3 3 0 0 1 51 23V39A3 3 0 0 1 48 42H30L22 49V42H16A3 3 0 0 1 13 39V23A3 3 0 0 1 16 20Z" stroke="W"/><rect x="18" y="26" width="8" height="8" rx="1.5" stroke="A"/><circle cx="31" cy="30" r="4" stroke="A"/><path d="M38 34L42 26L46 34Z" stroke="A"/>',
"acolhimento":'<path d="M32 46C20 38 15 31 17 25C19 19 27 18 32 24C37 18 45 19 47 25C49 31 44 38 32 46Z" stroke="W"/><path d="M32 37C27 33 25 30 26 27.5C27 25 30 25 32 27.5C34 25 37 25 38 27.5C39 30 37 33 32 37Z" fill="A" stroke="A"/>',
"acessibilidade-universal":'<circle cx="32" cy="32" r="16" stroke="W"/><circle cx="32" cy="22.5" r="2.5" fill="A"/><path d="M23.5 28L32 29.5L40.5 28M32 29.5V36L28 43M32 36L36 43" stroke="W"/>',
}
VAR={
 "cheio":  dict(bg='<circle cx="32" cy="32" r="32" fill="#280f91"/>', W="#ffffff", A="#38d6ff", scale=.78),
 "linha":  dict(bg='', W="#280f91", A="#38d6ff", scale=1),
 "claro":  dict(bg='<circle cx="32" cy="32" r="32" fill="#e5fbff"/>', W="#280f91", A="#1aa9d6", scale=.78),
}
js={}
for v,cfg in VAR.items():
  for n,g in G.items():
    body=g.replace('"W"',f'"{cfg["W"]}"').replace('"A"',f'"{cfg["A"]}"')
    s=cfg["scale"]; t=f'translate(32 32) scale({s}) translate(-32 -32)'
    svg=(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512">{cfg["bg"]}'
         f'<g transform="{t}" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">{body}</g></svg>')
    open(f"{OUT}/{v}/svg/nara-{n}.svg","w").write(svg)
    cairosvg.svg2png(bytestring=svg.encode(),write_to=f"{OUT}/{v}/png/nara-{n}.png",output_width=512,output_height=512)
    if v=="cheio": js[f"nara-{n}.svg"]=svg
open("pcd.json","w").write(json.dumps(js))
