# 04 · Furniture, opening parts, interiors

## Interactive parts
- `art(o,{type:'hinge'|'slide'|'custom', ax, ang, p:[hinge], v:[offset], label, msg:[open,closed], dur})` makes a sub-group openable (door, drawer, oven, dishwasher, storage bed with gas struts).
- `dor(g,w,h,x,y,z,mat,side,…)` door with handle; `drw(...)` drawer with tray.
- `tagPart(list,cfg)` custom parts (induction hob that lights up, taps with running water `water()`, screens `screen(m,'tv'|'pc'|'fry'|'cafe')`).
- Tapping a piece → INFO card (`showInfo`) with name, description, price, rotation buttons (saved in `casa-rot`) and choices (sofa, table, chairs).

## Real interiors (`hollowAll`)
Solid carcasses behind doors/drawers labelled `Door|Sliding door|Drawer|Wall cabinet` are hollowed: shell + front frame with holes only behind the doors (UVs consistent with the face, otherwise the colour changes), shelves or a rail with clothes if tall, drawers as trays.

## User choices
- Sofa (`SOFA`, per T=transition and F=future): existing, velvet, **IKEA Gullvalla 182×83** (F default), Nimara Lulu with chaise.
- Table (`DINE.t`): **Nimara Liam Ø120** (default) or Sklum Arnaiz Ø120; legs rotated by 45° (`legRot`) so the chairs fit on the diagonals.
- Chairs (`DINE.c`): **Ebba** (distance from centre 0.59), olive (0.5), current (0.45); on the diagonals, tucked under the top.

## Notable pieces (see catalog.md for all)
Kitchen `kitchenNow(3.66)` with a real inset sink, induction hob, Kenwood, Ninja Crispi; tall unit `columnUnit()` with fridge/oven; coffee corner `coffeeStation()` with De'Longhi Rivelia and bottles `bottleR`; bed `maverick()` Deghi 160×190 with animated storage; desks `deskReal()` sit-stand with curved monitor and `deskDual()` dual monitor; chair `chairErgo()`; robot `robotDock()` Dreame X60.
