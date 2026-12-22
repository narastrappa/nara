"""Gera as peças 3D (STL) das demonstrações de Sistemas Operacionais.

Uso: pip install manifold3d trimesh shapely matplotlib numpy
     python gerar_pecas.py [pasta_para_malhas_de_imagem]

Medidas em milímetros. FOLGA é a diferença entre pino e furo: aumente se as
peças ficarem apertadas na sua impressora.
"""
import sys
from pathlib import Path

import numpy as np
import trimesh
from manifold3d import CrossSection, Manifold
from matplotlib.font_manager import FontProperties
from matplotlib.textpath import TextPath

FOLGA = 0.5
FONTE = FontProperties(family="DejaVu Sans", weight="bold")
AQUI = Path(__file__).parent
IMAGENS = Path(sys.argv[1]) if len(sys.argv) > 1 else None


def caixa(x, y, z, pos=(0, 0, 0)):
    """Bloco centrado em x e y, apoiado em z = 0."""
    return Manifold.cube([x, y, z]).translate([pos[0] - x / 2, pos[1] - y / 2, pos[2]])


def cilindro(d, h, pos=(0, 0, 0)):
    return Manifold.cylinder(h, d / 2, quality=72).translate(list(pos))


def texto(t, largura, altura, esp):
    """Texto centrado na origem, no plano XY, que cabe em largura x altura."""
    # os contornos TrueType vêm em sentido horário: invertidos, ficam positivos
    polis = [p[-2::-1] for p in TextPath((0, 0), t, size=10, prop=FONTE).to_polygons()]
    m = CrossSection(polis).extrude(esp)
    x0, y0, _, x1, y1, _ = m.bounding_box()
    k = min(largura / (x1 - x0), altura / (y1 - y0))
    return m.translate([-(x0 + x1) / 2, -(y0 + y1) / 2, 0]).scale([k, k, 1])


def texto_frente(t, largura, altura, y, z, esp=1.0):
    """Texto em relevo na face da frente (y negativo)."""
    return texto(t, largura, altura, esp + 0.2).rotate([90, 0, 0]).translate([0, y + 0.2, z])


def salvar(nome, corpo, relevo=None, rebaixo=None):
    """Grava o STL. relevo é somado ao corpo e rebaixo é retirado dele."""
    peca = corpo
    if relevo is not None:
        peca = peca + relevo
    if rebaixo is not None:
        peca = peca - rebaixo
        corpo = peca

    def malha(m):
        g = m.to_mesh()
        return trimesh.Trimesh(np.asarray(g.vert_properties)[:, :3], np.asarray(g.tri_verts))

    t = malha(peca)
    assert t.is_watertight, nome
    t.export(AQUI / f"{nome}.stl")
    print(f"{nome:28s} {' x '.join(f'{v:.0f}' for v in t.extents)} mm  {t.volume / 1000:.0f} cm3")
    if IMAGENS:
        malha(corpo).export(IMAGENS / f"{nome}.stl")
        marca = relevo if relevo is not None else rebaixo
        if marca is not None:
            malha(marca).export(IMAGENS / f"{nome}-texto.stl")


# Aula 1: torre de camadas com trava no nível do sistema operacional
def torre():
    X, Y, Z, FURO = 110, 60, 16, 26
    cantos = [(sx * 47, sy * 22) for sx in (-1, 1) for sy in (-1, 1)]
    for nome, rotulo in (("a1-hardware", "HARDWARE"), ("a1-sistema-operacional", "SISTEMA OPERACIONAL"),
                         ("a1-utilitarios", "UTILITÁRIOS"), ("a1-aplicativos", "APLICATIVOS")):
        p = caixa(X, Y, Z)
        if nome == "a1-hardware":
            p -= cilindro(FURO, 9, (0, 0, Z - 8))
        else:
            p -= cilindro(FURO, Z + 2, (0, 0, -1))
            for x, y in cantos:
                p -= cilindro(6 + FOLGA, 6, (x, y, -0.01))
        if nome != "a1-aplicativos":
            for x, y in cantos:
                p += cilindro(6, 5, (x, y, Z))
        if nome == "a1-sistema-operacional":
            p -= Manifold.cube([X / 2 + 15, 29, 4]).translate([-14, -14.5, 7])
        salvar(nome, p, relevo=texto_frente(rotulo, X - 12, 8, -Y / 2, Z / 2))
    salvar("a1-trava", caixa(94, 28, 3.4), rebaixo=texto("TRAVA", 22, 6, 1).rotate([0, 0, 90]).translate([37, 0, 2.8]))
    salvar("a1-ficha-pedido", cilindro(24, 5), rebaixo=texto("PEDIDO", 19, 6, 1).translate([0, 0, 4.4]))


# Aula 2: trilho de tempo da CPU com blocos A, B e C
def trilho():
    N, PASSO = 10, 18
    X = N * PASSO + 8
    p, numeros = caixa(X, 34, 8), Manifold()
    for i in range(N):
        x = (i - (N - 1) / 2) * PASSO
        p -= caixa(17, 17, 6, (x, 6, 4))
        numeros += texto(str(i + 1), 9, 6, 1.2).translate([x, -10, 7.8])
    salvar("a2-trilho-cpu", p, relevo=numeros)
    for letra in "ABC":
        b = caixa(17 - FOLGA, 17 - FOLGA, 14)
        if letra == "B":  # ranhuras laterais: dá para reconhecer pelo tato
            for z in (6, 10):
                b -= caixa(30, 1.6, 1.6, (0, 8.4, z)) + caixa(30, 1.6, 1.6, (0, -8.4, z))
        if letra == "C":  # cantos cortados
            b ^= caixa(19.5, 19.5, 14).rotate([0, 0, 45])
        salvar(f"a2-bloco-{letra.lower()}", b, relevo=texto(letra, 10, 9, 1.2).translate([0, 0, 13.8]))


# Aula 3: hierarquia da memória
def hierarquia():
    niveis = [("a3-disco", "DISCO", 148), ("a3-ram", "RAM", 120), ("a3-cache", "CACHE", 92), ("a3-registradores", "REGISTRADORES", 64)]
    for i, (nome, rotulo, larg) in enumerate(niveis):
        p = caixa(larg, 40, 16)
        for x in (-20, 20):
            if i > 0:
                p -= cilindro(6 + FOLGA, 6, (x, 0, -0.01))
            if i < 3:
                p += cilindro(6, 5, (x, 0, 16))
        salvar(nome, p, relevo=texto_frente(rotulo, larg - 8, 8, -20, 8))


# Aula 4: caixa de sinalização (LEDs de 5 mm) e cartão de estado
def interrupcao():
    p = caixa(80, 46, 30) - caixa(75, 41, 30, (0, 0, -2.5))
    for x in (-18, 18):
        p -= cilindro(5.3, 10, (x, 0, 25))
    p -= caixa(14, 10, 10, (0, 23, -0.01))
    # impressa com o topo na mesa: vira a peça na hora de gravar
    salvar("a4-caixa-sinal", p.rotate([180, 0, 0]).translate([0, 0, 30]),
           relevo=texto_frente("INTERRUPÇÃO", 68, 9, -23, 14).rotate([180, 0, 0]).translate([0, 0, 30]))
    c = caixa(110, 44, 2.6) - cilindro(5, 5, (-49, 0, -1))
    linhas = (texto("ESTADO SALVO", 86, 9, 1).translate([4, 10, 2]) +
              texto("parei na instrução:", 60, 6, 1).translate([-9, -9, 2]) + caixa(24, 1, 1, (38, -13, 2)))
    salvar("a4-cartao-estado", c, rebaixo=linhas)


# Aula 5: fronteira entre modo usuário e modo kernel
def fronteira():
    p = caixa(130, 90, 4) + caixa(130, 6, 50, (0, 0, 0))
    p -= caixa(43, 12, 5.5, (32, 0, 4))
    t = (texto("USUÁRIO", 62, 11, 1.2).translate([-28, -25, 3.8]) + texto("KERNEL", 62, 11, 1.2).translate([-28, 25, 3.8]) +
         texto_frente("CHAMADA AO SISTEMA", 110, 9, -3, 32))
    salvar("a5-fronteira", p, relevo=t)
    salvar("a5-cartao-syscall", caixa(40, 62, 3.4), rebaixo=texto("SYSCALL", 50, 9, 1).rotate([0, 0, 90]).translate([0, 0, 2.8]))
    salvar("a5-acesso-direto", caixa(50, 30, 18), relevo=texto_frente("ACESSO", 40, 6, -15, 12.5) + texto_frente("DIRETO", 40, 6, -15, 5))


# Aula 6: processos e recursos exclusivos
def impasse():
    for n in (1, 2):
        # medidas diferentes: nenhum recurso cabe no encaixe do outro
        p = caixa(110, 60, 12) - cilindro(28 + 2 * FOLGA, 10, (-28, 4, 5)) - caixa(22 + 2 * FOLGA, 22 + 2 * FOLGA, 10, (28, 4, 5))
        t = (texto_frente(f"PROCESSO P{n}", 80, 7, -30, 6) + texto("R1", 12, 6, 1.2).translate([-28, -19, 11.8]) +
             texto("R2", 12, 6, 1.2).translate([28, -19, 11.8]))
        salvar(f"a6-processo-p{n}", p, relevo=t)
    salvar("a6-recurso-r1", cilindro(28, 20), relevo=texto("R1", 15, 9, 1.2).translate([0, 0, 19.8]))
    salvar("a6-recurso-r2", caixa(22, 22, 20), relevo=texto("R2", 16, 9, 1.2).translate([0, 0, 19.8]))


if __name__ == "__main__":
    for f in (torre, trilho, hierarquia, interrupcao, fronteira, impasse):
        f()
