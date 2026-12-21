import os, cairosvg
OUT="/mnt/project-files/site-nara/icones"
G={
"disciplinas":'<path d="M32 22C26 18 20 18 16 19V44C20 43 26 43 32 47C38 43 44 43 48 44V19C44 18 38 18 32 22Z" stroke="W"/><path d="M32 22V47" stroke="A"/>',
"pesquisa":'<path d="M27 16H37M29 16V27L19 44A3 3 0 0 0 22 48H42A3 3 0 0 0 45 44L35 27V16" stroke="W"/><path d="M23 39H41" stroke="A"/><circle cx="30" cy="43" r="1.8" fill="A"/><circle cx="36" cy="44" r="1.3" fill="A"/>',
"adaptacoes":'<circle cx="32" cy="17" r="3.5" fill="A"/><path d="M19 25L32 27L45 25M32 27V36L26 48M32 36L38 48" stroke="W"/>',
"robotica":'<rect x="19" y="24" width="26" height="20" rx="5" stroke="W"/><path d="M32 24V19M16 31V37M48 31V37M27 39H37" stroke="W"/><circle cx="32" cy="16.5" r="2.5" fill="A"/><circle cx="26" cy="32" r="2.6" fill="A"/><circle cx="38" cy="32" r="2.6" fill="A"/>',
"programacao":'<path d="M24 22L15 32L24 42M40 22L49 32L40 42" stroke="W"/><path d="M35 19L29 45" stroke="A"/>',
"sistemas-operacionais":'<rect x="15" y="18" width="34" height="28" rx="4" stroke="W"/><path d="M15 25H49" stroke="W"/><path d="M21 31L25 34.5L21 38M28 39H36" stroke="A"/>',
"projetos":'<path d="M32 15C39 20 41 29 38 40H26C23 29 25 20 32 15Z" stroke="W"/><path d="M26 33L21 41H26M38 33L43 41H38" stroke="W"/><circle cx="32" cy="27" r="3" stroke="A"/><path d="M29 44L32 50L35 44" stroke="A"/>',
"equipe":'<circle cx="32" cy="23" r="5" stroke="W"/><path d="M22 46C22 37 42 37 42 46" stroke="W"/><circle cx="18.5" cy="27" r="3.5" stroke="A"/><circle cx="45.5" cy="27" r="3.5" stroke="A"/><path d="M12 43C12 37 17 34 21 36M52 43C52 37 47 34 43 36" stroke="A"/>',
"novidades":'<path d="M17 28V36H24L40 44V20L24 28Z" stroke="W"/><path d="M24 36L27 45" stroke="W"/><path d="M45 26Q49 32 45 38" stroke="A"/>',
"links":'<path d="M28 36L36 28" stroke="A"/><path d="M27 31L23 35A6 6 0 0 0 31.5 43.5L35.5 39.5M37 33L41 29A6 6 0 0 0 32.5 20.5L28.5 24.5" stroke="W"/>',
"contato":'<rect x="15" y="20" width="34" height="24" rx="3" stroke="W"/><path d="M16 22L32 34L48 22" stroke="A"/>',
"download":'<path d="M32 15V36M24 28L32 36L40 28" stroke="A"/><path d="M17 38V44A3 3 0 0 0 20 47H44A3 3 0 0 0 47 44V38" stroke="W"/>',
"calendario":'<rect x="16" y="20" width="32" height="27" rx="4" stroke="W"/><path d="M16 28H48M24 16V23M40 16V23" stroke="W"/><circle cx="25" cy="35" r="2" fill="A"/><circle cx="32" cy="35" r="2" fill="A"/><circle cx="39" cy="35" r="2" fill="A"/><circle cx="25" cy="41" r="2" fill="A"/><circle cx="32" cy="41" r="2" fill="A"/>',
"bioluz":'<path d="M27 40C21 36 20 27 24 22C28 17 36 17 40 22C44 27 43 36 37 40Z" stroke="W"/><path d="M27 44H37M29 48H35" stroke="W"/><path d="M32 37C28 33 29 27 35 25C36 30 35 34 32 37ZM32 37V40" stroke="A"/>',
"inteligencia-artificial":'<rect x="21" y="21" width="22" height="22" rx="3" stroke="W"/><path d="M27 15V21M37 15V21M27 43V49M37 43V49M15 27H21M15 37H21M43 27H49M43 37H49" stroke="W"/><rect x="27" y="27" width="10" height="10" rx="2" fill="A"/>',
"videoaula":'<rect x="15" y="18" width="34" height="25" rx="4" stroke="W"/><path d="M25 48H39" stroke="W"/><path d="M29 25L38 30.5L29 36Z" fill="A" stroke="A"/>',
"atividades":'<rect x="19" y="18" width="26" height="30" rx="3" stroke="W"/><rect x="26" y="15" width="12" height="6" rx="2" stroke="W"/><path d="M24 29L26.5 31.5L30 27M24 39L26.5 41.5L30 37" stroke="A"/><path d="M34 29.5H40M34 39.5H40" stroke="W"/>',
"campus":'<path d="M32 48C32 48 20 37 20 28A12 12 0 0 1 44 28C44 37 32 48 32 48Z" stroke="W"/><circle cx="32" cy="28" r="4" fill="A"/>',
"estudantes":'<path d="M13 27L32 19L51 27L32 35Z" stroke="W"/><path d="M22 31V40C22 45 42 45 42 40V31" stroke="W"/><path d="M51 27V37" stroke="A"/><circle cx="51" cy="39" r="2" fill="A"/>',
"inicio":'<path d="M16 31L32 17L48 31M21 27V46H43V27" stroke="W"/><path d="M29 46V37H35V46" stroke="A"/>',
}
VAR={
 "cheio":  dict(bg='<circle cx="32" cy="32" r="32" fill="#280f91"/>', W="#ffffff", A="#38d6ff", scale=.78),
 "linha":  dict(bg='', W="#280f91", A="#38d6ff", scale=1),
 "claro":  dict(bg='<circle cx="32" cy="32" r="32" fill="#e5fbff"/>', W="#280f91", A="#1aa9d6", scale=.78),
}
for v,cfg in VAR.items():
  for d in ("svg","png"): os.makedirs(f"{OUT}/{v}/{d}",exist_ok=True)
  for n,g in G.items():
    body=g.replace('"W"',f'"{cfg["W"]}"').replace('"A"',f'"{cfg["A"]}"')
    s=cfg["scale"]; t=f'translate(32 32) scale({s}) translate(-32 -32)'
    svg=(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512">'
         f'<title>{n}</title>{cfg["bg"]}<g transform="{t}" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">{body}</g></svg>')
    open(f"{OUT}/{v}/svg/nara-{n}.svg","w").write(svg)
    cairosvg.svg2png(bytestring=svg.encode(),write_to=f"{OUT}/{v}/png/nara-{n}.png",output_width=512,output_height=512)
print(len(G))
