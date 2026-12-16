/* EVO OS Design System v1.19.1 */
(function () {
  "use strict";
  const DATA = {"worlds":{"graphite":{"name":"Machined Graphite","dark":{"bg":"#0E0F11","well":"#090a0c","surface":"#161719","raised":"#1e1f21","overlay":"#27282b","line":"#313235","line-strong":"#6f7174","ink":"#eef0f3","ink-muted":"#b6b7ba","ink-subtle":"#8f9093","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#79d963","caution":"#febd60","negative":"#fc7567"},"light":{"bg":"#DADDE1","well":"#cbced2","surface":"#e5e7ea","raised":"#ecedef","overlay":"#fefeff","line":"#b7babd","line-strong":"#717376","ink":"#141619","ink-muted":"#3e4044","ink-subtle":"#54575a","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#1f6409","caution":"#754e0b","negative":"#ae1114","positive-inv":"#79d963","caution-inv":"#febd60","negative-inv":"#fc7567"},"accent":"safety","accents":["safety","lime","mint","amber","electric"],"bar":["#FF762B","#D4F54A","#3B3F45","#DADDE1","#0E0F11"],"primary":"dark","group":"core"},"ember":{"name":"Emberline","dark":{"bg":"#0B0908","well":"#060504","surface":"#13100f","raised":"#1a1817","overlay":"#242120","line":"#2e2b2a","line-strong":"#6e6b69","ink":"#f3efed","ink-muted":"#bab7b5","ink-subtle":"#8c8988","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#81d76e","caution":"#fcbd65","negative":"#fe7366"},"light":{"bg":"#F8F4EE","well":"#e9e5df","surface":"#fcfaf5","raised":"#fffdfa","overlay":"#fffefd","line":"#d4d0ca","line-strong":"#87837e","ink":"#181611","ink-muted":"#514e49","ink-subtle":"#686560","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#287412","caution":"#8b5b04","negative":"#b9362e","positive-inv":"#81d76e","caution-inv":"#fcbd65","negative-inv":"#fe7366"},"accent":"ember","accents":["ember","molten","burnt","rose"],"bar":["#E88B2D","#D94418","#6E160B","#EAECEE","#0D0D0F"],"primary":"dark","group":"core"},"bone":{"name":"Bone Paper & Silk","dark":{"bg":"#100F12","well":"#0b0a0d","surface":"#18171a","raised":"#201f22","overlay":"#2a282c","line":"#333236","line-strong":"#727175","ink":"#f1eff4","ink-muted":"#b8b6bb","ink-subtle":"#929094","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#8dd37e","caution":"#ffbc67","negative":"#f57b6b"},"light":{"bg":"#F2EFE9","well":"#e3e0da","surface":"#fbf9f5","raised":"#fffdfa","overlay":"#fffefd","line":"#cecbc5","line-strong":"#827f7a","ink":"#181612","ink-muted":"#4e4c47","ink-subtle":"#65625d","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#326f25","caution":"#895703","negative":"#a83f33","positive-inv":"#8dd37e","caution-inv":"#ffbc67","negative-inv":"#f57b6b"},"accent":"apricot","accents":["apricot","cobalt","garnet"],"bar":["#A6421F","#2F3BFF","#96275D","#F2EFE9","#100F12"],"primary":"light","group":"core"},"oat":{"name":"Oat Milk & Forest","dark":{"bg":"#121610","well":"#0d100b","surface":"#1a1e18","raised":"#222620","overlay":"#2c302a","line":"#363a34","line-strong":"#747972","ink":"#edf2ea","ink-muted":"#b4b9b1","ink-subtle":"#949990","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#8cd37c","caution":"#fcbd6c","negative":"#f67a68"},"light":{"bg":"#EEE5D4","well":"#dfd6c5","surface":"#f6efe3","raised":"#fbf6ed","overlay":"#fffefd","line":"#cac1b1","line-strong":"#807869","ink":"#1a150b","ink-muted":"#4d4537","ink-subtle":"#635b4d","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#2b691d","caution":"#815201","negative":"#a2382b","positive-inv":"#8cd37c","caution-inv":"#fcbd6c","negative-inv":"#f67a68"},"accent":"tomato","accents":["tomato","moss","amber"],"bar":["#F2462E","#A7BD83","#F3BC74","#EEE5D4","#121610"],"primary":"light","group":"core"},"pine":{"name":"Pine & Terracotta","dark":{"bg":"#0B1614","well":"#06100f","surface":"#131e1c","raised":"#1b2624","overlay":"#25302e","line":"#2e3b38","line-strong":"#6c7a77","ink":"#e8f3f1","ink-muted":"#adbbb8","ink-subtle":"#8b9996","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#8dd37e","caution":"#fabf64","negative":"#f47c66"},"light":{"bg":"#EBE1D2","well":"#dcd2c3","surface":"#f2ebe1","raised":"#f7f2eb","overlay":"#fffefd","line":"#c7bdaf","line-strong":"#7e7568","ink":"#1b150c","ink-muted":"#4b4337","ink-subtle":"#61594c","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#2a661b","caution":"#79520a","negative":"#9e3726","positive-inv":"#8dd37e","caution-inv":"#fabf64","negative-inv":"#f47c66"},"accent":"terracotta","accents":["terracotta","moss","saffron"],"bar":["#F39A65","#F4A62A","#A7BD83","#EBE1D2","#0B1614"],"primary":"dark","group":"core"},"forest":{"name":"Forest Obsidian","dark":{"bg":"#050B0D","well":"#020608","surface":"#0b1315","raised":"#131a1d","overlay":"#1c2426","line":"#262e30","line-strong":"#656e70","ink":"#e8f2f5","ink-muted":"#afb9bc","ink-subtle":"#838d90","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#56dc8b","caution":"#f4c43b","negative":"#fe745c"},"light":{"bg":"#F2F5F2","well":"#e3e6e3","surface":"#f9fbf9","raised":"#fcfefc","overlay":"#fefffe","line":"#ced1ce","line-strong":"#818481","ink":"#151715","ink-muted":"#4d4f4d","ink-subtle":"#646664","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#04753f","caution":"#7d6109","negative":"#b83721","positive-inv":"#56dc8b","caution-inv":"#f4c43b","negative-inv":"#fe745c"},"accent":"jade","accents":["jade","moss","peach"],"bar":["#1FDC8A","#F5A576","#A7BD83","#F2F5F2","#050B0D"],"primary":"dark","group":"core"},"plum":{"name":"Plum & Marigold","dark":{"bg":"#161019","well":"#100b13","surface":"#1e1821","raised":"#26202a","overlay":"#302a34","line":"#3a343e","line-strong":"#79727e","ink":"#f3eef6","ink-muted":"#bcb4c0","ink-subtle":"#9a929e","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#81d76e","caution":"#fcbe5b","negative":"#fe7460"},"light":{"bg":"#F4E7D4","well":"#e5d8c5","surface":"#fbf2e4","raised":"#fff9f0","overlay":"#fffefd","line":"#d0c3b1","line-strong":"#857969","ink":"#1b150c","ink-muted":"#504739","ink-subtle":"#665c4e","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#206c05","caution":"#7e5604","negative":"#af2f20","positive-inv":"#81d76e","caution-inv":"#fcbe5b","negative-inv":"#fe7460"},"accent":"saffron","accents":["saffron","orchid","rose"],"bar":["#F4A62A","#DAA5E9","#EA88AB","#F4E7D4","#161019"],"primary":"dark","group":"core"},"apple-modern":{"name":"Apple Modern","dark":{"bg":"#1D1D1F","well":"#171719","surface":"#252527","raised":"#2e2e30","overlay":"#38383a","line":"#424245","line-strong":"#818184","ink":"#f0f0f3","ink-muted":"#b7b7ba","ink-subtle":"#a3a3a5","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#00dfa0","caution":"#f9c20a","negative":"#fd7b83"},"light":{"bg":"#F5F5F7","well":"#e6e6e8","surface":"#fafafb","raised":"#fdfdfe","overlay":"#fefeff","line":"#d1d1d3","line-strong":"#838385","ink":"#161617","ink-muted":"#4f4f51","ink-subtle":"#656567","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#127453","caution":"#7e6210","negative":"#c02841","positive-inv":"#00dfa0","caution-inv":"#f9c20a","negative-inv":"#fd7b83"},"accent":"apple-blue","accents":["apple-blue","electric","lime","mint"],"bar":["#007AFF","#AAAAAA","#6E6E73","#F5F5F7","#1D1D1F"],"primary":"light","group":"curated"},"vibrant-sunset":{"name":"Vibrant Sunset","dark":{"bg":"#1F1720","well":"#19121a","surface":"#271f28","raised":"#302831","overlay":"#3a323b","line":"#453c46","line-strong":"#847a85","ink":"#f4eef5","ink-muted":"#bdb4be","ink-subtle":"#a59ba6","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#81d76e","caution":"#fcbc70","negative":"#fd717b"},"light":{"bg":"#EADADA","well":"#dbcbcb","surface":"#f0e5e5","raised":"#f5eded","overlay":"#fffefe","line":"#c6b7b7","line-strong":"#7e7071","ink":"#1d1313","ink-muted":"#4a3e3e","ink-subtle":"#615454","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#1e6404","caution":"#7b4c00","negative":"#a62137","positive-inv":"#81d76e","caution-inv":"#fcbc70","negative-inv":"#fd717b"},"accent":"magenta","accents":["magenta","lilac","plum-ink","rose"],"bar":["#BE5CA9","#D59CC5","#4D3A4D","#EADADA","#1F1720"],"primary":"light","group":"curated"},"ocean-breeze":{"name":"Ocean Breeze","dark":{"bg":"#071628","well":"#0a1019","surface":"#171e27","raised":"#1f2730","overlay":"#29303a","line":"#333b44","line-strong":"#707983","ink":"#ebf1f8","ink-muted":"#b0b8c3","ink-subtle":"#9099a4","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#2adea1","caution":"#f4c43e","negative":"#fd717b"},"light":{"bg":"#E8F6FF","well":"#d9e7f0","surface":"#f5fbff","raised":"#fcfeff","overlay":"#fefeff","line":"#c4d2db","line-strong":"#78858d","ink":"#0d171e","ink-muted":"#445058","ink-subtle":"#5a676e","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#0d7352","caution":"#7d610c","negative":"#b83445","positive-inv":"#2adea1","caution-inv":"#f4c43e","negative-inv":"#fd717b"},"accent":"azure","accents":["azure","ocean","aqua","electric"],"bar":["#0B3D91","#3BA7F2","#7FE7D6","#E8F6FF","#071628"],"primary":"light","group":"curated"},"earthy-minimal":{"name":"Earthy Minimal","dark":{"bg":"#171E18","well":"#111812","surface":"#1f2620","raised":"#282f29","overlay":"#323933","line":"#3c443d","line-strong":"#7a837b","ink":"#ebf2ec","ink-muted":"#b1bab2","ink-subtle":"#9aa49b","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#8dd37e","caution":"#fcbe65","negative":"#f77e68"},"light":{"bg":"#F8F6EE","well":"#e9e7df","surface":"#fcfaf5","raised":"#fefdf9","overlay":"#fffefc","line":"#d4d2ca","line-strong":"#86847d","ink":"#171611","ink-muted":"#52504a","ink-subtle":"#68665f","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#38732a","caution":"#8c5d06","negative":"#ad4533","positive-inv":"#8dd37e","caution-inv":"#fcbe65","negative-inv":"#f77e68"},"accent":"clay","accents":["clay","sage","olive","moss"],"bar":["#C96F4F","#6B7F5B","#2E3A2F","#D9C9B2","#F8F6EE"],"primary":"light","group":"curated"},"abyssal-teal":{"name":"Abyssal Teal","dark":{"bg":"#061B20","well":"#071418","surface":"#152226","raised":"#1d2b2e","overlay":"#273539","line":"#313f43","line-strong":"#6f7e82","ink":"#e8f2f5","ink-muted":"#abbbbf","ink-subtle":"#8f9fa4","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#28df92","caution":"#f8c31e","negative":"#fa7860"},"light":{"bg":"#F0FDFA","well":"#e1eeeb","surface":"#f3fcfa","raised":"#f9fffe","overlay":"#fdfffe","line":"#ccd9d6","line-strong":"#7e8a87","ink":"#0f1816","ink-muted":"#495452","ink-subtle":"#616b69","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#14784d","caution":"#82650e","negative":"#c2341c","positive-inv":"#28df92","caution-inv":"#f8c31e","negative-inv":"#fa7860"},"accent":"teal-bright","accents":["teal-bright","sea-cyan","ocean-mint","aqua"],"bar":["#061B20","#0A3540","#116071","#14B8A6","#D5F4F2"],"primary":"dark","group":"curated"},"cyber-abyss":{"name":"Cyber Abyss","dark":{"bg":"#080F24","well":"#080b14","surface":"#141822","raised":"#1c202a","overlay":"#262a34","line":"#30343f","line-strong":"#6e7380","ink":"#ecf0f9","ink-muted":"#b2b7c3","ink-subtle":"#8d929f","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#00dfa0","caution":"#ffbc6a","negative":"#fc727c"},"light":{"bg":"#EAF2FA","well":"#dbe3eb","surface":"#f6fbff","raised":"#fcfeff","overlay":"#fefeff","line":"#c6ced6","line-strong":"#7b8289","ink":"#11171c","ink-muted":"#474e55","ink-subtle":"#5e646b","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#0b7150","caution":"#8a590c","negative":"#bd243e","positive-inv":"#00dfa0","caution-inv":"#ffbc6a","negative-inv":"#fc727c"},"accent":"cobalt-sky","accents":["cobalt-sky","sapphire","ice-blue","marigold-gold"],"bar":["#080F24","#102B55","#2879D0","#72B9F5","#D9EEFF"],"primary":"dark","group":"curated"},"midnight-emerald":{"name":"Midnight Emerald","dark":{"bg":"#071D16","well":"#091611","surface":"#17241f","raised":"#1f2c27","overlay":"#293631","line":"#33413b","line-strong":"#707f79","ink":"#e9f3ef","ink-muted":"#adbbb5","ink-subtle":"#91a09a","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#58db8e","caution":"#f3c441","negative":"#fc765e"},"light":{"bg":"#EEF5E6","well":"#dfe6d7","surface":"#f7fcf2","raised":"#fbfff7","overlay":"#fdfffc","line":"#cad1c2","line-strong":"#7e8476","ink":"#13180e","ink-muted":"#4a5043","ink-subtle":"#61665a","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#03733f","caution":"#7c610d","negative":"#b53823","positive-inv":"#58db8e","caution-inv":"#f3c441","negative-inv":"#fc765e"},"accent":"emerald-bright","accents":["emerald-bright","forest-leaf","chartreuse","jade"],"bar":["#071D16","#0E3B2E","#2E7D5B","#5EBE97","#D6F7E8"],"primary":"dark","group":"curated"},"charcoal-gold":{"name":"Charcoal & Gold","dark":{"bg":"#141210","well":"#0f0d0b","surface":"#1c1a18","raised":"#242220","overlay":"#2e2c2a","line":"#383634","line-strong":"#777573","ink":"#f2efec","ink-muted":"#bab7b4","ink-subtle":"#979592","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#8dd37e","caution":"#f6c162","negative":"#f57c66"},"light":{"bg":"#FBF5EB","well":"#ece6dc","surface":"#fefaf3","raised":"#fffdfa","overlay":"#fffefd","line":"#d7d1c7","line-strong":"#89837a","ink":"#19150e","ink-muted":"#544f46","ink-subtle":"#6a655c","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#387329","caution":"#875f00","negative":"#ad4533","positive-inv":"#8dd37e","caution-inv":"#f6c162","negative-inv":"#f57c66"},"accent":"liquid-gold","accents":["liquid-gold","muted-gold","honey-brass","champagne"],"bar":["#171513","#B89B61","#F5D76A","#DBCDBF","#FBF5EB"],"primary":"dark","group":"curated"},"burnt-copper":{"name":"Burnt Copper & Patina","dark":{"bg":"#15110F","well":"#0f0c0a","surface":"#1d1917","raised":"#25211f","overlay":"#2f2b28","line":"#393532","line-strong":"#797471","ink":"#f5efec","ink-muted":"#bcb6b3","ink-subtle":"#98938f","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#8dd37e","caution":"#fdbd66","negative":"#f57c67"},"light":{"bg":"#F2E9DC","well":"#e3dacd","surface":"#faf3ea","raised":"#fffaf4","overlay":"#fffefd","line":"#cec5b9","line-strong":"#837b70","ink":"#1b150c","ink-muted":"#4f473c","ink-subtle":"#665e54","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#306c21","caution":"#825509","negative":"#a43d2d","positive-inv":"#8dd37e","caution-inv":"#fdbd66","negative-inv":"#f57c67"},"accent":"copper","accents":["copper","oxide-green","saddle","coral-peach"],"bar":["#15110F","#8C3F22","#C66A3A","#4F7A68","#E8D7C0"],"primary":"dark","group":"curated"},"charcoal-rose":{"name":"Charcoal Rose","dark":{"bg":"#1E1618","well":"#181012","surface":"#261e20","raised":"#2f2629","overlay":"#393032","line":"#443b3d","line-strong":"#83797b","ink":"#f8edef","ink-muted":"#bfb4b7","ink-subtle":"#a4999b","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#8ed37f","caution":"#ffbc6a","negative":"#f47c72"},"light":{"bg":"#F7F4F1","well":"#e8e5e2","surface":"#fcfaf8","raised":"#fffdfc","overlay":"#fffefd","line":"#d3d0cd","line-strong":"#868380","ink":"#181614","ink-muted":"#514f4c","ink-subtle":"#676562","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#39722b","caution":"#8d5b11","negative":"#ab443e","positive-inv":"#8ed37f","caution-inv":"#ffbc6a","negative-inv":"#f47c72"},"accent":"dusty-rose","accents":["dusty-rose","muted-rose","soft-gold","burgundy"],"bar":["#2A1F22","#5B4B46","#C99291","#A79F99","#F7F4F1"],"primary":"dark","group":"curated"},"crimson-ruby":{"name":"Crimson Ruby","dark":{"bg":"#1A080B","well":"#100607","surface":"#1e1214","raised":"#271a1c","overlay":"#312425","line":"#3b2e2f","line-strong":"#7c6d6e","ink":"#f8edee","ink-muted":"#c3b3b5","ink-subtle":"#9c8b8d","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#80d76d","caution":"#fcbd6e","negative":"#ff716c"},"light":{"bg":"#FFF5F5","well":"#f0e6e6","surface":"#fff8f8","raised":"#fffdfd","overlay":"#fffefe","line":"#dbd1d1","line-strong":"#8c8383","ink":"#1b1414","ink-muted":"#574f4f","ink-subtle":"#6e6565","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#297612","caution":"#8e5c0b","negative":"#bb3638","positive-inv":"#80d76d","caution-inv":"#fcbd6e","negative-inv":"#ff716c"},"accent":"crimson","accents":["crimson","ruby","coral-rose","blush-berry"],"bar":["#4A0010","#B3123B","#DC2626","#F87171","#FFE4EA"],"primary":"dark","group":"curated"},"royal-plum":{"name":"Royal Plum","dark":{"bg":"#160A1D","well":"#0e0811","surface":"#1b151f","raised":"#231d27","overlay":"#2d2731","line":"#37313b","line-strong":"#76707b","ink":"#f3eef6","ink-muted":"#bbb4c0","ink-subtle":"#968f9b","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#2bdea1","caution":"#fcbd70","negative":"#fd717b"},"light":{"bg":"#F4E9F7","well":"#e5dae8","surface":"#fcf4fe","raised":"#fefdff","overlay":"#fffeff","line":"#d0c5d3","line-strong":"#847a87","ink":"#1a131c","ink-muted":"#504752","ink-subtle":"#665e69","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#006e4d","caution":"#885503","negative":"#b22e40","positive-inv":"#2bdea1","caution-inv":"#fcbd70","negative-inv":"#fd717b"},"accent":"amethyst","accents":["amethyst","periwinkle","blush-pink","orchid"],"bar":["#2A0E33","#6E2C82","#9B5BB0","#CFA6DC","#F4E9F7"],"primary":"dark","group":"curated"},"chrome-storm":{"name":"Chrome Storm","dark":{"bg":"#101316","well":"#0b0e10","surface":"#181b1e","raised":"#202326","overlay":"#2a2d30","line":"#34373a","line-strong":"#727679","ink":"#ecf1f5","ink-muted":"#b4b8bc","ink-subtle":"#92969a","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#31dda2","caution":"#f3c443","negative":"#fc727c"},"light":{"bg":"#F1F3F5","well":"#e2e4e6","surface":"#f9fafc","raised":"#fcfdfe","overlay":"#fefeff","line":"#cdcfd1","line-strong":"#808284","ink":"#151618","ink-muted":"#4d4e50","ink-subtle":"#636465","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#0f7251","caution":"#7c610e","negative":"#b53444","positive-inv":"#31dda2","caution-inv":"#f3c443","negative-inv":"#fc727c"},"accent":"steel-blue","accents":["steel-blue","chrome-silver","slate-teal","electric"],"bar":["#101316","#282D32","#505961","#C1CAD2","#F1F3F5"],"primary":"dark","group":"curated"},"acid-olive":{"name":"Acid Olive","dark":{"bg":"#0F1604","well":"#0c0f06","surface":"#191d13","raised":"#21251b","overlay":"#2a2f24","line":"#35392e","line-strong":"#73786b","ink":"#eef2e9","ink-muted":"#b4baad","ink-subtle":"#92988b","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#6ada7f","caution":"#f5c33c","negative":"#fe755c"},"light":{"bg":"#F1F2EF","well":"#e2e3e0","surface":"#fafaf8","raised":"#fdfefc","overlay":"#fefefe","line":"#cdcecb","line-strong":"#80817e","ink":"#161614","ink-muted":"#4d4e4b","ink-subtle":"#646462","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#03742c","caution":"#7c5f05","negative":"#b6351f","positive-inv":"#6ada7f","caution-inv":"#f5c33c","negative-inv":"#fe755c"},"accent":"chartreuse","accents":["chartreuse","lime","moss","emerald-bright"],"bar":["#0F1604","#41433B","#BAEB5B","#C7CBB8","#F1F2EF"],"primary":"dark","group":"curated"},"blood-moon":{"name":"Blood Moon","dark":{"bg":"#240A12","well":"#160b0e","surface":"#24181b","raised":"#2d2023","overlay":"#372a2d","line":"#423437","line-strong":"#827275","ink":"#f8edef","ink-muted":"#c2b3b6","ink-subtle":"#a39296","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#81d76e","caution":"#fdbc6f","negative":"#fe7172"},"light":{"bg":"#F9EDF1","well":"#eadee2","surface":"#fff8fa","raised":"#fffdfd","overlay":"#fffefe","line":"#d5c9cd","line-strong":"#887d81","ink":"#1b1316","ink-muted":"#544a4e","ink-subtle":"#6b6064","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#25710d","caution":"#8a5705","negative":"#b63139","positive-inv":"#81d76e","caution-inv":"#fdbc6f","negative-inv":"#fe7172"},"accent":"blood-rose","accents":["blood-rose","lunar-pink","crimson","champagne"],"bar":["#240A12","#4A1020","#7A1F3D","#B52D50","#E87991"],"primary":"dark","group":"curated"},"toxic-fallout":{"name":"Toxic Fallout","dark":{"bg":"#0F1F17","well":"#0d1812","surface":"#1b2620","raised":"#232f29","overlay":"#2d3933","line":"#37443d","line-strong":"#74837b","ink":"#eaf3ed","ink-muted":"#aebbb4","ink-subtle":"#96a49c","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#68da81","caution":"#f4c43e","negative":"#ff775e"},"light":{"bg":"#F1F8E4","well":"#e2e9d5","surface":"#f8fcee","raised":"#fcfff6","overlay":"#fefffb","line":"#cdd4c0","line-strong":"#808673","ink":"#14180d","ink-muted":"#4c5141","ink-subtle":"#636858","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#047630","caution":"#7e620c","negative":"#b83823","positive-inv":"#68da81","caution-inv":"#f4c43e","negative-inv":"#ff775e"},"accent":"reactor-lime","accents":["reactor-lime","fallout-moss","jade","amber"],"bar":["#0F1F17","#263D20","#4B681F","#83A82D","#C5E66B"],"primary":"dark","group":"curated"},"swiss-noir":{"name":"Swiss Noir","dark":{"bg":"#09090B","well":"#050506","surface":"#101013","raised":"#18181a","overlay":"#212124","line":"#2b2b2e","line-strong":"#6b6b6e","ink":"#f0f0f3","ink-muted":"#b7b7ba","ink-subtle":"#89898c","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#78d962","caution":"#fdbc69","negative":"#fd746d"},"light":{"bg":"#FAFAFA","well":"#ebebeb","surface":"#fafafa","raised":"#fdfdfd","overlay":"#fefefe","line":"#d6d6d6","line-strong":"#878787","ink":"#161616","ink-muted":"#525252","ink-subtle":"#696969","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#28780f","caution":"#925e05","negative":"#c42d30","positive-inv":"#78d962","caution-inv":"#fdbc69","negative-inv":"#fd746d"},"accent":"signal-red","accents":["signal-red","bauhaus-yellow","electric","chrome-silver"],"bar":["#09090B","#222226","#E6332A","#F2C12E","#FAFAFA"],"primary":"light","group":"curated"},"nordic-glacier":{"name":"Nordic Glacier","dark":{"bg":"#0D1520","well":"#090f18","surface":"#171d26","raised":"#1f252f","overlay":"#282f39","line":"#323943","line-strong":"#707883","ink":"#ebf1f8","ink-muted":"#b0b8c3","ink-subtle":"#8f98a3","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#17dea0","caution":"#f8c31a","negative":"#fb737d"},"light":{"bg":"#EEF4F8","well":"#dfe5e9","surface":"#f7fbfe","raised":"#fcfeff","overlay":"#fefeff","line":"#cad0d4","line-strong":"#7e8387","ink":"#131719","ink-muted":"#4a4f52","ink-subtle":"#606569","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#127251","caution":"#7d6000","negative":"#be2941","positive-inv":"#17dea0","caution-inv":"#f8c31a","negative-inv":"#fb737d"},"accent":"arctic-cyan","accents":["arctic-cyan","fjord-blue","ice-blue","mint"],"bar":["#0D1520","#1E3A5F","#2E6F9E","#38BDF8","#EEF4F8"],"primary":"light","group":"curated"},"kyoto-matcha":{"name":"Kyoto Matcha","dark":{"bg":"#141913","well":"#0f130e","surface":"#1c211b","raised":"#242a23","overlay":"#2e342d","line":"#383e37","line-strong":"#767d75","ink":"#ecf2eb","ink-muted":"#b3bab1","ink-subtle":"#979d95","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#8bd381","caution":"#eec561","negative":"#f47d66"},"light":{"bg":"#F5F2E8","well":"#e6e3d9","surface":"#fcfaf3","raised":"#fffdf8","overlay":"#fffefc","line":"#d1cec4","line-strong":"#848178","ink":"#18160f","ink-muted":"#504d46","ink-subtle":"#67645c","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#32712a","caution":"#7d5f08","negative":"#a94230","positive-inv":"#8bd381","caution-inv":"#eec561","negative-inv":"#f47d66"},"accent":"matcha-leaf","accents":["matcha-leaf","persimmon","bamboo-gold","moss"],"bar":["#141913","#3B4F2B","#7A9E52","#D95D39","#F5F2E8"],"primary":"light","group":"curated"},"oscilloscope":{"name":"Oscilloscope","dark":{"bg":"#06110C","well":"#030c07","surface":"#0d1914","raised":"#15211c","overlay":"#1e2b25","line":"#28352f","line-strong":"#66746d","ink":"#e9f3ee","ink-muted":"#adbbb4","ink-subtle":"#86948d","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#48de81","caution":"#f9c20a","negative":"#fc765e"},"light":{"bg":"#ECF4EE","well":"#dde5df","surface":"#f6fcf8","raised":"#fbfffc","overlay":"#fdfffd","line":"#c8d0ca","line-strong":"#7c837e","ink":"#121814","ink-muted":"#4a4f4b","ink-subtle":"#5e655f","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#11733c","caution":"#7c600c","negative":"#be2a10","positive-inv":"#48de81","caution-inv":"#f9c20a","negative-inv":"#fc765e"},"accent":"phosphor-green","accents":["phosphor-green","scope-amber","sea-cyan","jade"],"bar":["#06110C","#0D291C","#1A5C38","#39FF88","#FFB000"],"primary":"dark","group":"curated"},"yves-indigo":{"name":"Yves Klein Indigo","dark":{"bg":"#080D29","well":"#080b14","surface":"#151822","raised":"#1d202a","overlay":"#262a34","line":"#30343e","line-strong":"#6e737e","ink":"#edf0f9","ink-muted":"#b3b7c3","ink-subtle":"#8e929f","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#00dfa0","caution":"#ffbc6a","negative":"#fc727c"},"light":{"bg":"#F2F4FC","well":"#e3e5ed","surface":"#f9faff","raised":"#fdfdff","overlay":"#fefeff","line":"#ced0d8","line-strong":"#81838a","ink":"#14161b","ink-muted":"#4d4f55","ink-subtle":"#63656c","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#107352","caution":"#8e5a00","negative":"#c02841","positive-inv":"#00dfa0","caution-inv":"#ffbc6a","negative-inv":"#fc727c"},"accent":"klein-blue","accents":["klein-blue","cobalt-sky","periwinkle","liquid-gold"],"bar":["#080D29","#13226B","#2E4BFF","#8DA2FF","#F2F4FC"],"primary":"dark","group":"curated"},"sakura-sumi":{"name":"Sakura & Sumi","dark":{"bg":"#141115","well":"#0f0c0f","surface":"#1c191d","raised":"#242125","overlay":"#2e2b2f","line":"#383539","line-strong":"#777479","ink":"#f3eef4","ink-muted":"#bab6bb","ink-subtle":"#979399","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#82d670","caution":"#ffbc6a","negative":"#fc7278"},"light":{"bg":"#FBF5F6","well":"#ece6e7","surface":"#fdf9fa","raised":"#fffdfd","overlay":"#fffefe","line":"#d7d1d2","line-strong":"#898384","ink":"#191516","ink-muted":"#544f50","ink-subtle":"#6a6566","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#2b7516","caution":"#905b01","negative":"#b83743","positive-inv":"#82d670","caution-inv":"#ffbc6a","negative-inv":"#fc7278"},"accent":"sakura-petal","accents":["sakura-petal","vermilion-seal","lunar-pink","soft-gold"],"bar":["#141115","#352932","#E84A3C","#F29CB8","#FBF5F6"],"primary":"light","group":"curated"},"blue-smoke":{"name":"Blue Smoke","dark":{"bg":"#101820","well":"#0b121a","surface":"#182028","raised":"#202931","overlay":"#2a333b","line":"#343d46","line-strong":"#727c86","ink":"#eaf1f8","ink-muted":"#afb9c3","ink-subtle":"#929ca8","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#28dea1","caution":"#f7c328","negative":"#fd717b"},"light":{"bg":"#F5F7FA","well":"#e6e8eb","surface":"#f9fafc","raised":"#fcfdff","overlay":"#fefeff","line":"#d1d3d6","line-strong":"#838588","ink":"#151618","ink-muted":"#4f5053","ink-subtle":"#66676a","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#0e7553","caution":"#7f630e","negative":"#be2f44","positive-inv":"#28dea1","caution-inv":"#f7c328","negative-inv":"#fd717b"},"accent":"rain-blue","accents":["rain-blue","mist-blue","steel-blue","chrome-silver"],"bar":["#101820","#2D3E50","#7895B2","#D8E1EA","#F7FAFC"],"primary":"dark","group":"curated"},"pink-cloud":{"name":"Pink Cloud","dark":{"bg":"#1B1520","well":"#151019","surface":"#231d27","raised":"#2b2630","overlay":"#35303a","line":"#403a45","line-strong":"#7e7884","ink":"#f2eef6","ink-muted":"#bbb4c0","ink-subtle":"#a099a6","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#82d670","caution":"#ffbc6b","negative":"#fc727c"},"light":{"bg":"#FFF1F7","well":"#f0e2e8","surface":"#fff8fb","raised":"#fffdfe","overlay":"#fffefe","line":"#dbcdd3","line-strong":"#8d8086","ink":"#1c1317","ink-muted":"#574c51","ink-subtle":"#6e6267","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#2b7415","caution":"#8f5a00","negative":"#b73646","positive-inv":"#82d670","caution-inv":"#ffbc6b","negative-inv":"#fc727c"},"accent":"cloud-pink","accents":["cloud-pink","lavender-mist","soft-sky","plum-ink"],"bar":["#FAD2E1","#FFF1F7","#DBCFF0","#BDE0FE","#3A303F"],"primary":"light","group":"curated"},"glacier-blush":{"name":"Glacier Blush","dark":{"bg":"#111717","well":"#0c1111","surface":"#191f1f","raised":"#212727","overlay":"#2b3131","line":"#353c3c","line-strong":"#727a7a","ink":"#eaf2f2","ink-muted":"#b1b9b9","ink-subtle":"#929a9a","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#83d670","caution":"#febc6a","negative":"#fc746e"},"light":{"bg":"#F1F7F7","well":"#e2e8e8","surface":"#f7fbfb","raised":"#fbfefe","overlay":"#fdffff","line":"#cdd3d3","line-strong":"#808585","ink":"#131717","ink-muted":"#4c5151","ink-subtle":"#616767","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#2b7518","caution":"#8f5a00","negative":"#b83839","positive-inv":"#83d670","caution-inv":"#febc6a","negative-inv":"#fc746e"},"accent":"blush-quartz","accents":["blush-quartz","glacier-mint","dusty-rose","slate-teal"],"bar":["#F7CBCA","#DDD3D3","#F1F7F7","#BDD7D8","#5D6B6B"],"primary":"light","group":"curated"},"botanical-sage":{"name":"Botanical Sage","dark":{"bg":"#051F20","well":"#091818","surface":"#172626","raised":"#202e2f","overlay":"#293939","line":"#344344","line-strong":"#718283","ink":"#e7f3f3","ink-muted":"#abbbbc","ink-subtle":"#92a4a5","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#7dd58e","caution":"#ecc664","negative":"#f47e68"},"light":{"bg":"#EAF5EC","well":"#dbe6dd","surface":"#f5fcf6","raised":"#fafffb","overlay":"#fdfffd","line":"#c6d1c8","line-strong":"#7a847c","ink":"#111812","ink-muted":"#475049","ink-subtle":"#5e6660","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#207237","caution":"#7b600d","negative":"#a84332","positive-inv":"#7dd58e","caution-inv":"#ecc664","negative-inv":"#f47e68"},"accent":"viridian-sage","accents":["viridian-sage","deep-viridian","oxide-green","moss"],"bar":["#051F20","#163832","#235347","#8EB69B","#DAF1DE"],"primary":"dark","group":"curated"},"avocado-grove":{"name":"Avocado Grove","dark":{"bg":"#0E2010","well":"#101810","surface":"#1d261e","raised":"#262f26","overlay":"#2f3930","line":"#3a433a","line-strong":"#788278","ink":"#ebf2eb","ink-muted":"#b0bbb1","ink-subtle":"#99a499","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#89d483","caution":"#edc662","negative":"#f57e68"},"light":{"bg":"#EEF3E7","well":"#dfe4d8","surface":"#f8fcf3","raised":"#fcfff8","overlay":"#fefffb","line":"#cacfc3","line-strong":"#7e8378","ink":"#14170f","ink-muted":"#4a4e44","ink-subtle":"#61655b","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#30712d","caution":"#7b600a","negative":"#a84332","positive-inv":"#89d483","caution-inv":"#edc662","negative-inv":"#f57e68"},"accent":"avocado-leaf","accents":["avocado-leaf","orchard-green","matcha-leaf","moss"],"bar":["#0E2010","#253C1B","#3E5B2E","#5B7F49","#83A56D"],"primary":"dark","group":"curated"},"obsidian-gold":{"name":"Obsidian Gold","dark":{"bg":"#080705","well":"#040402","surface":"#0f0e0b","raised":"#171613","overlay":"#201f1c","line":"#2a2825","line-strong":"#6b6965","ink":"#f2f0eb","ink-muted":"#b9b7b3","ink-subtle":"#8a8884","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#76d967","caution":"#ffbe38","negative":"#fb775f"},"light":{"bg":"#FAF6E6","well":"#ebe7d7","surface":"#fdfaef","raised":"#fffef7","overlay":"#fffefc","line":"#d6d2c2","line-strong":"#888475","ink":"#19160b","ink-muted":"#545043","ink-subtle":"#696658","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#197704","caution":"#856009","negative":"#bf3018","positive-inv":"#76d967","caution-inv":"#ffbe38","negative-inv":"#fb775f"},"accent":"trophy-gold","accents":["trophy-gold","sun-gold","liquid-gold","honey-brass"],"bar":["#000000","#8B5A00","#D4A017","#F8D36B","#FFFBE6"],"primary":"dark","group":"curated"},"harbor-slate":{"name":"Harbor Slate","dark":{"bg":"#111619","well":"#0c1013","surface":"#191e21","raised":"#21262a","overlay":"#2b3034","line":"#353a3e","line-strong":"#73797e","ink":"#eaf1f6","ink-muted":"#b2b8bd","ink-subtle":"#93999d","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#28dea1","caution":"#f7c329","negative":"#fd717b"},"light":{"bg":"#EEF3F9","well":"#dfe4ea","surface":"#f7faff","raised":"#fcfdff","overlay":"#fefeff","line":"#cacfd5","line-strong":"#7e8288","ink":"#13161a","ink-muted":"#4b4e53","ink-subtle":"#616469","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#087251","caution":"#7c6007","negative":"#bb2b41","positive-inv":"#28dea1","caution-inv":"#f7c329","negative-inv":"#fd717b"},"accent":"coastal-teal","accents":["coastal-teal","harbor-blue","steel-blue","oxide-green"],"bar":["#343D41","#41544E","#51778A","#6E88A1","#CFDCEB"],"primary":"dark","group":"curated"},"espresso-linen":{"name":"Espresso & Linen","dark":{"bg":"#140E0B","well":"#0e0906","surface":"#1c1613","raised":"#241e1a","overlay":"#2e2724","line":"#38312e","line-strong":"#78706d","ink":"#f7eee9","ink-muted":"#beb5b1","ink-subtle":"#988f8b","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#8fd380","caution":"#fbbe69","negative":"#f37e68"},"light":{"bg":"#F1E8E0","well":"#e2d9d1","surface":"#f9f2ed","raised":"#fef9f5","overlay":"#fffefd","line":"#cdc4bc","line-strong":"#827a73","ink":"#1b150f","ink-muted":"#4e4740","ink-subtle":"#655d56","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#316b24","caution":"#825500","negative":"#a23e2d","positive-inv":"#8fd380","caution-inv":"#fbbe69","negative-inv":"#f37e68"},"accent":"roast-umber","accents":["roast-umber","taupe-stone","saddle","champagne"],"bar":["#2D1E17","#523F31","#796254","#9D8A7C","#EADDD3"],"primary":"light","group":"curated"},"sky-red-sun":{"name":"Sky & Red Sun","dark":{"bg":"#08142C","well":"#0b1018","surface":"#181d27","raised":"#20262f","overlay":"#2a2f3a","line":"#343a44","line-strong":"#717883","ink":"#ecf0f8","ink-muted":"#b1b8c3","ink-subtle":"#9298a5","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#78d962","caution":"#ffbc6a","negative":"#fd7375"},"light":{"bg":"#EEF7FF","well":"#dfe8f0","surface":"#f6fbff","raised":"#fcfeff","overlay":"#fefeff","line":"#cad3db","line-strong":"#7d858c","ink":"#11171c","ink-muted":"#4a5157","ink-subtle":"#5f676e","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#25760a","caution":"#8f5a00","negative":"#c12939","positive-inv":"#78d962","caution-inv":"#ffbc6a","negative-inv":"#fd7375"},"accent":"red-sun","accents":["red-sun","clear-sky","cobalt-sky","sunlit-apricot"],"bar":["#0A47B7","#2196F3","#BDE4FF","#FFD6A5","#FF3B30"],"primary":"light","group":"curated"},"velvet-coral":{"name":"Velvet Coral","dark":{"bg":"#1A0F2E","well":"#120f19","surface":"#201d27","raised":"#282530","overlay":"#322f3a","line":"#3c3945","line-strong":"#7b7886","ink":"#f1eff7","ink-muted":"#b8b5c2","ink-subtle":"#9b98a5","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#81d76d","caution":"#fdbc6f","negative":"#fe7178"},"light":{"bg":"#FAF0EE","well":"#ebe1df","surface":"#fff8f7","raised":"#fffdfc","overlay":"#fffefe","line":"#d6ccca","line-strong":"#89807e","ink":"#1b1413","ink-muted":"#544c4a","ink-subtle":"#6b6260","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#277310","caution":"#8c5909","negative":"#b73140","positive-inv":"#81d76d","caution-inv":"#fdbc6f","negative-inv":"#fe7178"},"accent":"coral-dusk","accents":["coral-dusk","berry-orchid","velvet-plum","rose"],"bar":["#1A0F2E","#3B1B4F","#7A2E6F","#D6598F","#FF6B6B"],"primary":"dark","group":"curated"},"storm-sun":{"name":"Storm & Sun","dark":{"bg":"#131820","well":"#0e121a","surface":"#1b2028","raised":"#232931","overlay":"#2d333b","line":"#373d46","line-strong":"#757c86","ink":"#ebf0f8","ink-muted":"#b1b8c3","ink-subtle":"#959ca6","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#6fda6b","caution":"#fdbf34","negative":"#fc775e"},"light":{"bg":"#ECF2F8","well":"#dde3e9","surface":"#f6fbff","raised":"#fcfeff","overlay":"#fefeff","line":"#c8ced4","line-strong":"#7c8287","ink":"#12171b","ink-muted":"#494e53","ink-subtle":"#606469","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#107313","caution":"#805d0f","negative":"#bd2b13","positive-inv":"#6fda6b","caution-inv":"#fdbf34","negative-inv":"#fc775e"},"accent":"sun-yellow","accents":["sun-yellow","summit-slate","steel-blue","chrome-silver"],"bar":["#131820","#2C3540","#7B91A6","#DCE7F0","#FFD21F"],"primary":"dark","group":"curated"},"canyon-oasis":{"name":"Canyon Oasis","dark":{"bg":"#170D09","well":"#110805","surface":"#1f1510","raised":"#281d18","overlay":"#322622","line":"#3c302b","line-strong":"#7d6f69","ink":"#f8eeea","ink-muted":"#c2b4ae","ink-subtle":"#9c8e88","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#7cd68b","caution":"#edc660","negative":"#f57c66"},"light":{"bg":"#F6EFE5","well":"#e7e0d6","surface":"#fef9f2","raised":"#fffdfa","overlay":"#fffefd","line":"#d2cbc1","line-strong":"#867f76","ink":"#1a150e","ink-muted":"#514b43","ink-subtle":"#686159","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#1e7134","caution":"#7b5f04","negative":"#a8412f","positive-inv":"#7cd68b","caution-inv":"#edc660","negative-inv":"#f57c66"},"accent":"oasis-turquoise","accents":["oasis-turquoise","canyon-cocoa","saddle","aqua"],"bar":["#170D09","#2B1710","#8C6954","#EADBC8","#19D3C5"],"primary":"dark","group":"curated"},"obsidian-frost":{"name":"Obsidian Frost","dark":{"bg":"#100F13","well":"#0b0a0e","surface":"#18171b","raised":"#201f23","overlay":"#2a282d","line":"#333237","line-strong":"#727176","ink":"#f0eff5","ink-muted":"#b8b6bc","ink-subtle":"#919096","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#29dea1","caution":"#fcbd70","negative":"#fd717b"},"light":{"bg":"#F3F5FA","well":"#e4e6eb","surface":"#f9fafe","raised":"#fdfdff","overlay":"#fefeff","line":"#cfd1d6","line-strong":"#818388","ink":"#151619","ink-muted":"#4e4f53","ink-subtle":"#64656a","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#0e7453","caution":"#8e5b0e","negative":"#bd2e43","positive-inv":"#29dea1","caution-inv":"#fcbd70","negative-inv":"#fd717b"},"accent":"frost-periwinkle","accents":["frost-periwinkle","orchid-mist","warm-cashmere","chrome-silver"],"bar":["#100F13","#1C1E20","#C9B5B3","#E2B8DC","#B8CCE8"],"primary":"dark","group":"curated"},"burnt-sienna":{"name":"Burnt Sienna","dark":{"bg":"#1A0C04","well":"#110804","surface":"#1f150f","raised":"#281d17","overlay":"#322720","line":"#3c312a","line-strong":"#7c7068","ink":"#f7eee9","ink-muted":"#c1b5ad","ink-subtle":"#9c8f87","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#8dd37d","caution":"#fdbd64","negative":"#f57c65"},"light":{"bg":"#FFF4E8","well":"#f0e5d9","surface":"#fff9f2","raised":"#fffdfb","overlay":"#fffefd","line":"#dbd0c4","line-strong":"#8c8277","ink":"#1c140c","ink-muted":"#574e44","ink-subtle":"#6e655b","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#377329","caution":"#8b5c04","negative":"#ad4432","positive-inv":"#8dd37d","caution-inv":"#fdbd64","negative-inv":"#f57c65"},"accent":"burnt-orange","accents":["burnt-orange","caramel-glow","cinnamon-roast","champagne"],"bar":["#5A2600","#8C3E00","#BF5700","#FFC084","#FFF3E6"],"primary":"light","group":"curated"},"apple-gallery":{"name":"Apple Gallery","dark":{"bg":"#161617","well":"#101011","surface":"#1e1e1f","raised":"#262627","overlay":"#303031","line":"#3a3a3c","line-strong":"#79797b","ink":"#f0f0f1","ink-muted":"#b7b7b8","ink-subtle":"#99999a","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#02dfa0","caution":"#f9c20c","negative":"#fc727c"},"light":{"bg":"#FFFFFF","well":"#f0f0f0","surface":"#fafafa","raised":"#fdfdfd","overlay":"#fefefe","line":"#dbdbdb","line-strong":"#8a8a8a","ink":"#161616","ink-muted":"#555555","ink-subtle":"#6c6c6c","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#0d7b57","caution":"#86680d","negative":"#c32b43","positive-inv":"#02dfa0","caution-inv":"#f9c20c","negative-inv":"#fc727c"},"accent":"apple-sky","accents":["apple-sky","apple-blue","titanium","chrome-silver"],"bar":["#0071E3","#8E8E93","#E8E8ED","#FFFFFF","#161617"],"primary":"light","group":"curated"},"linear-obsidian":{"name":"Linear Obsidian","dark":{"bg":"#08090A","well":"#040506","surface":"#0f1011","raised":"#171819","overlay":"#202123","line":"#2a2b2c","line-strong":"#696b6c","ink":"#eef0f2","ink-muted":"#b6b7b9","ink-subtle":"#88898b","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#11dfa0","caution":"#febc6c","negative":"#fb737c"},"light":{"bg":"#FFFFFF","well":"#f0f0f0","surface":"#fafafa","raised":"#fdfdfd","overlay":"#fefefe","line":"#dbdbdb","line-strong":"#8a8a8a","ink":"#161616","ink-muted":"#555555","ink-subtle":"#6c6c6c","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#117b57","caution":"#956010","negative":"#c22d44","positive-inv":"#11dfa0","caution-inv":"#febc6c","negative-inv":"#fb737c"},"accent":"linear-indigo","accents":["linear-indigo","linear-violet","chrome-silver","titanium"],"bar":["#5E6AD2","#7170FF","#0F1011","#F7F8F8","#08090A"],"primary":"dark","group":"curated"},"midnight-neon":{"name":"Midnight Neon (Opt-in)","dark":{"bg":"#0F172A","well":"#0e121b","surface":"#1b202a","raised":"#242832","overlay":"#2d323d","line":"#373c47","line-strong":"#757b87","ink":"#ecf0f9","ink-muted":"#b2b7c3","ink-subtle":"#959ba9","rim":"rgba(255, 246, 236, 0.11)","shade":"rgba(0, 0, 0, 0.62)","positive":"#22dea1","caution":"#fdbc6e","negative":"#fe707b"},"light":{"bg":"#EDE9FE","well":"#dedaef","surface":"#f6f5ff","raised":"#fdfcff","overlay":"#fefeff","line":"#c9c5da","line-strong":"#7f7b8e","ink":"#16141e","ink-muted":"#4b4857","ink-subtle":"#615e6d","rim":"rgba(255, 255, 255, 0.85)","shade":"rgba(40, 28, 18, 0.20)","positive":"#0e6d4e","caution":"#86550d","negative":"#b22b3f","positive-inv":"#22dea1","caution-inv":"#fdbc6e","negative-inv":"#fe707b"},"accent":"violet","accents":["violet","cyan","lavender","electric"],"bar":["#7C3AED","#22D3EE","#A78BFA","#EDE9FE","#0F172A"],"primary":"dark","group":"opt-in"}},"accents":{"safety":{"name":"Safety Orange","base":"#FF762B","dark":{"fill":"#FF762B","on":"#14100D","ink":"#ff7e3c","deep":"#4e1d02"},"light":{"fill":"#FF762B","on":"#14100D","ink":"#913c08","deep":"#803100","inv":"#ff7e3c"}},"lime":{"name":"Lime","base":"#D4F54A","dark":{"fill":"#D4F54A","on":"#14100D","ink":"#d4f54a","deep":"#2a3300"},"light":{"fill":"#D4F54A","on":"#14100D","ink":"#4d5c05","deep":"#475405","inv":"#d4f54a"}},"mint":{"name":"Mint","base":"#9BE8C8","dark":{"fill":"#9BE8C8","on":"#14100D","ink":"#9be8c8","deep":"#013727"},"light":{"fill":"#9BE8C8","on":"#14100D","ink":"#086248","deep":"#095b43","inv":"#9be8c8"}},"amber":{"name":"Amber","base":"#F3BC74","dark":{"fill":"#F3BC74","on":"#14100D","ink":"#f3bc74","deep":"#412801"},"light":{"fill":"#F3BC74","on":"#14100D","ink":"#784e02","deep":"#694407","inv":"#f3bc74"}},"ember":{"name":"Molten Ember","base":"#FF7A45","dark":{"fill":"#FF7A45","on":"#14100D","ink":"#fc7f4f","deep":"#511a02"},"light":{"fill":"#FF7A45","on":"#14100D","ink":"#97380b","deep":"#842c00","inv":"#fc7f4f"}},"molten":{"name":"Deep Molten","base":"#D94418","dark":{"fill":"#d33e0e","on":"#FFFAF5","ink":"#fc7f5e","deep":"#561100"},"light":{"fill":"#d33e0e","on":"#FFFAF5","ink":"#a12b03","deep":"#892404","inv":"#fc7f5e"}},"burnt":{"name":"Burnt Amber","base":"#E88B2D","dark":{"fill":"#E88B2D","on":"#14100D","ink":"#ea8d2f","deep":"#462402"},"light":{"fill":"#E88B2D","on":"#14100D","ink":"#814806","deep":"#733e00","inv":"#ea8d2f"}},"rose":{"name":"Rose","base":"#EA88AB","dark":{"fill":"#EA88AB","on":"#14100D","ink":"#ea88ab","deep":"#57032e"},"light":{"fill":"#EA88AB","on":"#14100D","ink":"#90375b","deep":"#7f284d","inv":"#ea88ab"}},"apricot":{"name":"Apricot","base":"#A6421F","dark":{"fill":"#A6421F","on":"#FFFAF5","ink":"#f18663","deep":"#541600"},"light":{"fill":"#A6421F","on":"#FFFAF5","ink":"#993610","deep":"#852a04","inv":"#f18663"}},"cobalt":{"name":"Electric Cobalt","base":"#2F3BFF","dark":{"fill":"#2F3BFF","on":"#FFFAF5","ink":"#809ffc","deep":"#12078b"},"light":{"fill":"#2F3BFF","on":"#FFFAF5","ink":"#2b31f7","deep":"#2301e0","inv":"#809ffc"}},"garnet":{"name":"Garnet Rose","base":"#96275D","dark":{"fill":"#96275D","on":"#FFFAF5","ink":"#f27cad","deep":"#570231"},"light":{"fill":"#96275D","on":"#FFFAF5","ink":"#96275d","deep":"#871751","inv":"#f27cad"}},"tomato":{"name":"Tomato","base":"#F2462E","dark":{"fill":"#F2462E","on":"#14100D","ink":"#ff7b64","deep":"#5a0801"},"light":{"fill":"#F2462E","on":"#14100D","ink":"#a91f0b","deep":"#8f1807","inv":"#ff7b64"}},"moss":{"name":"Moss","base":"#A7BD83","dark":{"fill":"#A7BD83","on":"#14100D","ink":"#a7bd83","deep":"#253400"},"light":{"fill":"#A7BD83","on":"#14100D","ink":"#4a5d26","deep":"#43551e","inv":"#a7bd83"}},"terracotta":{"name":"Terracotta","base":"#F39A65","dark":{"fill":"#F39A65","on":"#14100D","ink":"#f39a65","deep":"#4b2001"},"light":{"fill":"#F39A65","on":"#14100D","ink":"#8c4105","deep":"#793807","inv":"#f39a65"}},"saffron":{"name":"Saffron","base":"#F4A62A","dark":{"fill":"#F4A62A","on":"#14100D","ink":"#f4a62a","deep":"#412700"},"light":{"fill":"#F4A62A","on":"#14100D","ink":"#774d06","deep":"#6a4401","inv":"#f4a62a"}},"jade":{"name":"Luminous Mint","base":"#1FDC8A","dark":{"fill":"#1FDC8A","on":"#14100D","ink":"#1fdc8a","deep":"#00381f"},"light":{"fill":"#1FDC8A","on":"#14100D","ink":"#02643b","deep":"#045c37","inv":"#1fdc8a"}},"peach":{"name":"Peach Apricot","base":"#F5A576","dark":{"fill":"#F5A576","on":"#14100D","ink":"#f5a576","deep":"#4b1f00"},"light":{"fill":"#F5A576","on":"#14100D","ink":"#8a430f","deep":"#793805","inv":"#f5a576"}},"orchid":{"name":"Orchid","base":"#DAA5E9","dark":{"fill":"#DAA5E9","on":"#14100D","ink":"#daa5e9","deep":"#441550"},"light":{"fill":"#DAA5E9","on":"#14100D","ink":"#744481","deep":"#663773","inv":"#daa5e9"}},"electric":{"name":"Electric Blue","base":"#2D6BFF","dark":{"fill":"#2b68fc","on":"#FFFAF5","ink":"#76a1fb","deep":"#001b80"},"light":{"fill":"#2b68fc","on":"#FFFAF5","ink":"#0c45d8","deep":"#0033c7","inv":"#76a1fb"}},"apple-blue":{"name":"Apple Blue","base":"#007AFF","dark":{"fill":"#006feb","on":"#FFFAF5","ink":"#68a4fa","deep":"#002b63"},"light":{"fill":"#006feb","on":"#FFFAF5","ink":"#0753ae","deep":"#02499c","inv":"#68a4fa"}},"magenta":{"name":"Sunset Magenta","base":"#BE5CA9","dark":{"fill":"#BE5CA9","on":"#14100D","ink":"#e57fce","deep":"#520246"},"light":{"fill":"#BE5CA9","on":"#14100D","ink":"#8f307d","deep":"#7d1d6c","inv":"#e57fce"}},"lilac":{"name":"Sunset Lilac","base":"#D59CC5","dark":{"fill":"#D59CC5","on":"#14100D","ink":"#d59cc5","deep":"#48193d"},"light":{"fill":"#D59CC5","on":"#14100D","ink":"#78456b","deep":"#6a395e","inv":"#d59cc5"}},"plum-ink":{"name":"Deep Plum","base":"#4D3A4D","dark":{"fill":"#4D3A4D","on":"#FFFAF5","ink":"#b29cb2","deep":"#392739"},"light":{"fill":"#4D3A4D","on":"#FFFAF5","ink":"#4d3a4d","deep":"#594559","inv":"#b29cb2"}},"azure":{"name":"Ocean Azure","base":"#3BA7F2","dark":{"fill":"#3BA7F2","on":"#14100D","ink":"#3faaf5","deep":"#003150"},"light":{"fill":"#3BA7F2","on":"#14100D","ink":"#075a8c","deep":"#04517f","inv":"#3faaf5"}},"ocean":{"name":"Deep Ocean","base":"#0B3D91","dark":{"fill":"#0B3D91","on":"#FFFAF5","ink":"#70a3fb","deep":"#00266e"},"light":{"fill":"#0B3D91","on":"#FFFAF5","ink":"#0b3d91","deep":"#16479c","inv":"#70a3fb"}},"aqua":{"name":"Seafoam Aqua","base":"#7FE7D6","dark":{"fill":"#7FE7D6","on":"#14100D","ink":"#7fe7d6","deep":"#003630"},"light":{"fill":"#7FE7D6","on":"#14100D","ink":"#046257","deep":"#045a50","inv":"#7fe7d6"}},"clay":{"name":"Earthy Clay","base":"#C96F4F","dark":{"fill":"#C96F4F","on":"#14100D","ink":"#e88b6a","deep":"#531600"},"light":{"fill":"#C96F4F","on":"#14100D","ink":"#913c1c","deep":"#822f0b","inv":"#e88b6a"}},"sage":{"name":"Earthy Sage","base":"#6B7F5B","dark":{"fill":"#667a56","on":"#FFFAF5","ink":"#94a983","deep":"#233413"},"light":{"fill":"#667a56","on":"#FFFAF5","ink":"#495c3a","deep":"#415432","inv":"#94a983"}},"olive":{"name":"Deep Olive","base":"#2E3A2F","dark":{"fill":"#2E3A2F","on":"#FFFAF5","ink":"#99a79a","deep":"#263127"},"light":{"fill":"#2E3A2F","on":"#FFFAF5","ink":"#2e3a2f","deep":"#445145","inv":"#99a79a"}},"violet":{"name":"Electric Violet","base":"#7C3AED","dark":{"fill":"#7C3AED","on":"#FFFAF5","ink":"#ac93fc","deep":"#360674"},"light":{"fill":"#7C3AED","on":"#FFFAF5","ink":"#6d21da","deep":"#5b03bc","inv":"#ac93fc"}},"cyan":{"name":"Neon Cyan","base":"#22D3EE","dark":{"fill":"#22D3EE","on":"#14100D","ink":"#22d3ee","deep":"#00353d"},"light":{"fill":"#22D3EE","on":"#14100D","ink":"#045f6d","deep":"#035764","inv":"#22d3ee"}},"lavender":{"name":"Soft Lavender","base":"#A78BFA","dark":{"fill":"#A78BFA","on":"#14100D","ink":"#ac92fb","deep":"#370673"},"light":{"fill":"#A78BFA","on":"#14100D","ink":"#6242aa","deep":"#543299","inv":"#ac92fb"}},"teal-bright":{"name":"Teal Mint","base":"#14B8A6","dark":{"fill":"#14B8A6","on":"#14100D","ink":"#14b8a6","deep":"#033630"},"light":{"fill":"#14B8A6","on":"#14100D","ink":"#006258","deep":"#005a50","inv":"#14b8a6"}},"sea-cyan":{"name":"Abyssal Cyan","base":"#65C6CE","dark":{"fill":"#65C6CE","on":"#14100D","ink":"#65c6ce","deep":"#023539"},"light":{"fill":"#65C6CE","on":"#14100D","ink":"#0e6065","deep":"#00585e","inv":"#65c6ce"}},"ocean-mint":{"name":"Ocean Mint","base":"#02C39A","dark":{"fill":"#02C39A","on":"#14100D","ink":"#02c39a","deep":"#003729"},"light":{"fill":"#02C39A","on":"#14100D","ink":"#00624c","deep":"#025b47","inv":"#02c39a"}},"cobalt-sky":{"name":"Cobalt Sky","base":"#4F7BFF","dark":{"fill":"#4F7BFF","on":"#14100D","ink":"#7ca0fb","deep":"#0b0190"},"light":{"fill":"#4F7BFF","on":"#14100D","ink":"#2749c9","deep":"#1c39b9","inv":"#7ca0fb"}},"sapphire":{"name":"Sapphire","base":"#2879D0","dark":{"fill":"#2375cc","on":"#FFFAF5","ink":"#5da6fb","deep":"#002d5b"},"light":{"fill":"#2375cc","on":"#FFFAF5","ink":"#0b57a0","deep":"#054d90","inv":"#5da6fb"}},"ice-blue":{"name":"Ice Blue","base":"#72B9F5","dark":{"fill":"#72B9F5","on":"#14100D","ink":"#72b9f5","deep":"#003052"},"light":{"fill":"#72B9F5","on":"#14100D","ink":"#065a90","deep":"#025182","inv":"#72b9f5"}},"steel-blue":{"name":"Slate Blue","base":"#5B8DBE","dark":{"fill":"#5B8DBE","on":"#14100D","ink":"#74a7d9","deep":"#012f54"},"light":{"fill":"#5B8DBE","on":"#14100D","ink":"#285987","deep":"#1e507d","inv":"#74a7d9"}},"slate-teal":{"name":"Storm Slate","base":"#7B919C","dark":{"fill":"#7B919C","on":"#14100D","ink":"#8fa6b1","deep":"#1d313a"},"light":{"fill":"#7B919C","on":"#14100D","ink":"#445963","deep":"#3c505a","inv":"#8fa6b1"}},"marigold-gold":{"name":"Marigold Gold","base":"#FFBE3D","dark":{"fill":"#FFBE3D","on":"#14100D","ink":"#ffbe3d","deep":"#3e2a01"},"light":{"fill":"#FFBE3D","on":"#14100D","ink":"#735000","deep":"#654707","inv":"#ffbe3d"}},"liquid-gold":{"name":"Liquid Gold","base":"#F5D76A","dark":{"fill":"#F5D76A","on":"#14100D","ink":"#f5d76a","deep":"#382d00"},"light":{"fill":"#F5D76A","on":"#14100D","ink":"#685505","deep":"#5c4c00","inv":"#f5d76a"}},"muted-gold":{"name":"Tailored Gold","base":"#B89B61","dark":{"fill":"#B89B61","on":"#14100D","ink":"#bc9f65","deep":"#3c2b00"},"light":{"fill":"#B89B61","on":"#14100D","ink":"#6d5214","deep":"#634805","inv":"#bc9f65"}},"honey-brass":{"name":"Honey Brass","base":"#F6C56B","dark":{"fill":"#F6C56B","on":"#14100D","ink":"#f6c56b","deep":"#3d2a00"},"light":{"fill":"#F6C56B","on":"#14100D","ink":"#70510c","deep":"#644706","inv":"#f6c56b"}},"champagne":{"name":"Champagne","base":"#F2D48C","dark":{"fill":"#F2D48C","on":"#14100D","ink":"#f2d48c","deep":"#3b2b00"},"light":{"fill":"#F2D48C","on":"#14100D","ink":"#6c5306","deep":"#614901","inv":"#f2d48c"}},"soft-gold":{"name":"Soft Gold","base":"#C9A46A","dark":{"fill":"#C9A46A","on":"#14100D","ink":"#c9a46a","deep":"#3f2900"},"light":{"fill":"#C9A46A","on":"#14100D","ink":"#715011","deep":"#674601","inv":"#c9a46a"}},"copper":{"name":"Polished Copper","base":"#C66A3A","dark":{"fill":"#C66A3A","on":"#14100D","ink":"#ea8a5b","deep":"#4f1c00"},"light":{"fill":"#C66A3A","on":"#14100D","ink":"#903e0a","deep":"#7e3300","inv":"#ea8a5b"}},"oxide-green":{"name":"Oxide Patina","base":"#4F7A68","dark":{"fill":"#4F7A68","on":"#FFFAF5","ink":"#80ac99","deep":"#093727"},"light":{"fill":"#4F7A68","on":"#FFFAF5","ink":"#335e4d","deep":"#2c5746","inv":"#80ac99"}},"saddle":{"name":"Saddle Leather","base":"#A88462","dark":{"fill":"#A88462","on":"#14100D","ink":"#c19c79","deep":"#442602"},"light":{"fill":"#A88462","on":"#14100D","ink":"#71502f","deep":"#664525","inv":"#c19c79"}},"coral-peach":{"name":"Peach Coral","base":"#FF7A59","dark":{"fill":"#FF7A59","on":"#14100D","ink":"#fb7f5f","deep":"#561101"},"light":{"fill":"#FF7A59","on":"#14100D","ink":"#a12b08","deep":"#892407","inv":"#fb7f5f"}},"emerald-bright":{"name":"Emerald Mint","base":"#5EBE97","dark":{"fill":"#5EBE97","on":"#14100D","ink":"#5ebe97","deep":"#013726"},"light":{"fill":"#5EBE97","on":"#14100D","ink":"#0a6347","deep":"#0a5b41","inv":"#5ebe97"}},"forest-leaf":{"name":"Forest Leaf","base":"#4F7942","dark":{"fill":"#4F7942","on":"#FFFAF5","ink":"#82af75","deep":"#0f3800"},"light":{"fill":"#4F7942","on":"#FFFAF5","ink":"#37602a","deep":"#305923","inv":"#82af75"}},"chartreuse":{"name":"Acid Chartreuse","base":"#BAEB5B","dark":{"fill":"#BAEB5B","on":"#14100D","ink":"#baeb5b","deep":"#253401"},"light":{"fill":"#BAEB5B","on":"#14100D","ink":"#455e08","deep":"#3f5607","inv":"#baeb5b"}},"dusty-rose":{"name":"Dusty Rose","base":"#C99291","dark":{"fill":"#C99291","on":"#14100D","ink":"#cc9594","deep":"#4a1e1f"},"light":{"fill":"#C99291","on":"#14100D","ink":"#7a4949","deep":"#6d3e3e","inv":"#cc9594"}},"muted-rose":{"name":"Muted Rose","base":"#C98C96","dark":{"fill":"#C98C96","on":"#14100D","ink":"#d0929c","deep":"#4c1b26"},"light":{"fill":"#C98C96","on":"#14100D","ink":"#7d4650","deep":"#703a45","inv":"#d0929c"}},"burgundy":{"name":"Burgundy Wine","base":"#7A3F56","dark":{"fill":"#7A3F56","on":"#FFFAF5","ink":"#d390a8","deep":"#4d172f"},"light":{"fill":"#7A3F56","on":"#FFFAF5","ink":"#7a3f56","deep":"#71374e","inv":"#d390a8"}},"crimson":{"name":"Crimson Red","base":"#DC2626","dark":{"fill":"#DC2626","on":"#FFFAF5","ink":"#fd7d71","deep":"#5d0003"},"light":{"fill":"#DC2626","on":"#FFFAF5","ink":"#af0a13","deep":"#93060d","inv":"#fd7d71"}},"ruby":{"name":"Ruby Rose","base":"#E0436A","dark":{"fill":"#d33660","on":"#FFFAF5","ink":"#fc7991","deep":"#5a0220"},"light":{"fill":"#d33660","on":"#FFFAF5","ink":"#aa1245","deep":"#8f0c38","inv":"#fc7991"}},"coral-rose":{"name":"Coral Rose","base":"#F87171","dark":{"fill":"#F87171","on":"#14100D","ink":"#fc7c7b","deep":"#5c000e"},"light":{"fill":"#F87171","on":"#14100D","ink":"#a5222d","deep":"#93051e","inv":"#fc7c7b"}},"blush-berry":{"name":"Blush Berry","base":"#DB2777","dark":{"fill":"#d92576","on":"#FFFAF5","ink":"#fd76a4","deep":"#58032b"},"light":{"fill":"#d92576","on":"#FFFAF5","ink":"#aa0358","deep":"#8f0048","inv":"#fd76a4"}},"blush-pink":{"name":"Blush Pink","base":"#F472B6","dark":{"fill":"#F472B6","on":"#14100D","ink":"#f876ba","deep":"#550336"},"light":{"fill":"#F472B6","on":"#14100D","ink":"#9e206b","deep":"#8b005b","inv":"#f876ba"}},"amethyst":{"name":"Royal Amethyst","base":"#9B5BB0","dark":{"fill":"#9a5aaf","on":"#FFFAF5","ink":"#cd8ae3","deep":"#49035b"},"light":{"fill":"#9a5aaf","on":"#FFFAF5","ink":"#7b3c8f","deep":"#6b2d7f","inv":"#cd8ae3"}},"periwinkle":{"name":"Soft Periwinkle","base":"#7A7FD6","dark":{"fill":"#7A7FD6","on":"#14100D","ink":"#959cf5","deep":"#251e6c"},"light":{"fill":"#7A7FD6","on":"#14100D","ink":"#4c4d9f","deep":"#414191","inv":"#959cf5"}},"chrome-silver":{"name":"Chrome Silver","base":"#C1CAD2","dark":{"fill":"#C1CAD2","on":"#14100D","ink":"#c1cad2","deep":"#282f35"},"light":{"fill":"#C1CAD2","on":"#14100D","ink":"#4f575e","deep":"#464e55","inv":"#c1cad2"}},"blood-rose":{"name":"Blood Rose","base":"#B52D50","dark":{"fill":"#B52D50","on":"#FFFAF5","ink":"#fd7890","deep":"#5a011f"},"light":{"fill":"#B52D50","on":"#FFFAF5","ink":"#a61c44","deep":"#8f0a37","inv":"#fd7890"}},"lunar-pink":{"name":"Lunar Pink","base":"#E87991","dark":{"fill":"#E87991","on":"#14100D","ink":"#f18199","deep":"#590423"},"light":{"fill":"#E87991","on":"#14100D","ink":"#98314d","deep":"#87203f","inv":"#f18199"}},"reactor-lime":{"name":"Reactor Lime","base":"#C5E66B","dark":{"fill":"#C5E66B","on":"#14100D","ink":"#c5e66b","deep":"#283300"},"light":{"fill":"#C5E66B","on":"#14100D","ink":"#4b5d05","deep":"#445504","inv":"#c5e66b"}},"fallout-moss":{"name":"Fallout Moss","base":"#83A82D","dark":{"fill":"#83A82D","on":"#14100D","ink":"#8aaf36","deep":"#253400"},"light":{"fill":"#83A82D","on":"#14100D","ink":"#465e01","deep":"#405601","inv":"#8aaf36"}},"signal-red":{"name":"Signal Red","base":"#E6332A","dark":{"fill":"#df2a23","on":"#FFFAF5","ink":"#fc7d6d","deep":"#5d0001"},"light":{"fill":"#df2a23","on":"#FFFAF5","ink":"#af0a0b","deep":"#930607","inv":"#fc7d6d"}},"bauhaus-yellow":{"name":"Bauhaus Yellow","base":"#F2C12E","dark":{"fill":"#F2C12E","on":"#14100D","ink":"#f2c12e","deep":"#3b2b00"},"light":{"fill":"#F2C12E","on":"#14100D","ink":"#6b5304","deep":"#604a01","inv":"#f2c12e"}},"arctic-cyan":{"name":"Arctic Cyan","base":"#38BDF8","dark":{"fill":"#38BDF8","on":"#14100D","ink":"#38bdf8","deep":"#003348"},"light":{"fill":"#38BDF8","on":"#14100D","ink":"#085d7f","deep":"#045473","inv":"#38bdf8"}},"fjord-blue":{"name":"Fjord Blue","base":"#2E6F9E","dark":{"fill":"#2E6F9E","on":"#FFFAF5","ink":"#69a9db","deep":"#00314f"},"light":{"fill":"#2E6F9E","on":"#FFFAF5","ink":"#165b88","deep":"#06517f","inv":"#69a9db"}},"matcha-leaf":{"name":"Matcha Leaf","base":"#7A9E52","dark":{"fill":"#7A9E52","on":"#14100D","ink":"#89ae61","deep":"#203500"},"light":{"fill":"#7A9E52","on":"#14100D","ink":"#3f5f0e","deep":"#385802","inv":"#89ae61"}},"persimmon":{"name":"Persimmon","base":"#D95D39","dark":{"fill":"#D95D39","on":"#14100D","ink":"#fd7e59","deep":"#551400"},"light":{"fill":"#D95D39","on":"#14100D","ink":"#9f2f06","deep":"#872706","inv":"#fd7e59"}},"bamboo-gold":{"name":"Bamboo Gold","base":"#D4A843","dark":{"fill":"#D4A843","on":"#14100D","ink":"#d4a843","deep":"#3c2b01"},"light":{"fill":"#D4A843","on":"#14100D","ink":"#6f5201","deep":"#624907","inv":"#d4a843"}},"phosphor-green":{"name":"Phosphor Green","base":"#39FF88","dark":{"fill":"#39FF88","on":"#14100D","ink":"#39ff88","deep":"#033818"},"light":{"fill":"#39FF88","on":"#14100D","ink":"#0e6331","deep":"#015d2b","inv":"#39ff88"}},"scope-amber":{"name":"Scope Amber","base":"#FFB000","dark":{"fill":"#FFB000","on":"#14100D","ink":"#ffb000","deep":"#402900"},"light":{"fill":"#FFB000","on":"#14100D","ink":"#744f0a","deep":"#674604","inv":"#ffb000"}},"klein-blue":{"name":"Yves Klein Blue","base":"#2E4BFF","dark":{"fill":"#2E4BFF","on":"#FFFAF5","ink":"#7ea0fe","deep":"#0e078c"},"light":{"fill":"#2E4BFF","on":"#FFFAF5","ink":"#2538ee","deep":"#1d1ad9","inv":"#7ea0fe"}},"sakura-petal":{"name":"Sakura Petal","base":"#F29CB8","dark":{"fill":"#F29CB8","on":"#14100D","ink":"#f29cb8","deep":"#540b2d"},"light":{"fill":"#F29CB8","on":"#14100D","ink":"#893d59","deep":"#792f4c","inv":"#f29cb8"}},"vermilion-seal":{"name":"Vermilion Seal","base":"#E84A3C","dark":{"fill":"#d6382c","on":"#FFFAF5","ink":"#ff7b6b","deep":"#5c0302"},"light":{"fill":"#d6382c","on":"#FFFAF5","ink":"#ad140f","deep":"#920e0a","inv":"#ff7b6b"}},"rain-blue":{"name":"Rain Blue","base":"#7895B2","dark":{"fill":"#7895B2","on":"#14100D","ink":"#88a6c4","deep":"#163048"},"light":{"fill":"#7895B2","on":"#14100D","ink":"#3e5973","deep":"#35506a","inv":"#88a6c4"}},"mist-blue":{"name":"Mist Blue","base":"#7C8EA3","dark":{"fill":"#7C8EA3","on":"#14100D","ink":"#93a5bb","deep":"#202f40"},"light":{"fill":"#7C8EA3","on":"#14100D","ink":"#48586b","deep":"#3e4f62","inv":"#93a5bb"}},"cloud-pink":{"name":"Cloud Pink","base":"#E698B8","dark":{"fill":"#E698B8","on":"#14100D","ink":"#e698b8","deep":"#511032"},"light":{"fill":"#E698B8","on":"#14100D","ink":"#843f5e","deep":"#763251","inv":"#e698b8"}},"lavender-mist":{"name":"Lavender Mist","base":"#A992E2","dark":{"fill":"#A992E2","on":"#14100D","ink":"#ad96e6","deep":"#351a60"},"light":{"fill":"#A992E2","on":"#14100D","ink":"#614992","deep":"#543c84","inv":"#ad96e6"}},"soft-sky":{"name":"Soft Sky","base":"#7BBBF7","dark":{"fill":"#7BBBF7","on":"#14100D","ink":"#7bbbf7","deep":"#013053"},"light":{"fill":"#7BBBF7","on":"#14100D","ink":"#16598f","deep":"#075085","inv":"#7bbbf7"}},"blush-quartz":{"name":"Blush Quartz","base":"#E29896","dark":{"fill":"#E29896","on":"#14100D","ink":"#e29896","deep":"#521619"},"light":{"fill":"#E29896","on":"#14100D","ink":"#844343","deep":"#763737","inv":"#e29896"}},"glacier-mint":{"name":"Glacier Mint","base":"#7EAAB0","dark":{"fill":"#7EAAB0","on":"#14100D","ink":"#7eaab0","deep":"#06343a"},"light":{"fill":"#7EAAB0","on":"#14100D","ink":"#335d63","deep":"#2a555a","inv":"#7eaab0"}},"viridian-sage":{"name":"Viridian Sage","base":"#8EB69B","dark":{"fill":"#8EB69B","on":"#14100D","ink":"#8eb69b","deep":"#113621"},"light":{"fill":"#8EB69B","on":"#14100D","ink":"#395e46","deep":"#32573f","inv":"#8eb69b"}},"deep-viridian":{"name":"Deep Viridian","base":"#235347","dark":{"fill":"#235347","on":"#FFFAF5","ink":"#7cad9e","deep":"#01372c"},"light":{"fill":"#235347","on":"#FFFAF5","ink":"#235347","deep":"#27574b","inv":"#7cad9e"}},"avocado-leaf":{"name":"Avocado Leaf","base":"#83A56D","dark":{"fill":"#83A56D","on":"#14100D","ink":"#8bad74","deep":"#1a3600"},"light":{"fill":"#83A56D","on":"#14100D","ink":"#405f2a","deep":"#395722","inv":"#8bad74"}},"orchard-green":{"name":"Orchard Green","base":"#5B7F49","dark":{"fill":"#597d47","on":"#FFFAF5","ink":"#87ad75","deep":"#163700"},"light":{"fill":"#597d47","on":"#FFFAF5","ink":"#3c5f2a","deep":"#365823","inv":"#87ad75"}},"trophy-gold":{"name":"Trophy Gold","base":"#D4A017","dark":{"fill":"#D4A017","on":"#14100D","ink":"#d4a017","deep":"#3c2b00"},"light":{"fill":"#D4A017","on":"#14100D","ink":"#6e520b","deep":"#624805","inv":"#d4a017"}},"sun-gold":{"name":"Sun Gold","base":"#F8D36B","dark":{"fill":"#F8D36B","on":"#14100D","ink":"#f8d36b","deep":"#3a2c00"},"light":{"fill":"#F8D36B","on":"#14100D","ink":"#6a5409","deep":"#5f4a04","inv":"#f8d36b"}},"coastal-teal":{"name":"Coastal Teal","base":"#51778A","dark":{"fill":"#51778A","on":"#FFFAF5","ink":"#81a8bc","deep":"#0b3243"},"light":{"fill":"#51778A","on":"#FFFAF5","ink":"#365b6d","deep":"#2d5264","inv":"#81a8bc"}},"harbor-blue":{"name":"Harbor Blue","base":"#6E88A1","dark":{"fill":"#6E88A1","on":"#14100D","ink":"#8ba6c0","deep":"#193045"},"light":{"fill":"#6E88A1","on":"#14100D","ink":"#405970","deep":"#375066","inv":"#8ba6c0"}},"roast-umber":{"name":"Roast Umber","base":"#9A7B67","dark":{"fill":"#9A7B67","on":"#14100D","ink":"#bd9c87","deep":"#412715"},"light":{"fill":"#9A7B67","on":"#14100D","ink":"#6d503d","deep":"#624633","inv":"#bd9c87"}},"taupe-stone":{"name":"Taupe Stone","base":"#9D8A7C","dark":{"fill":"#9D8A7C","on":"#14100D","ink":"#b39f91","deep":"#3a2a1e"},"light":{"fill":"#9D8A7C","on":"#14100D","ink":"#655346","deep":"#5a493d","inv":"#b39f91"}},"red-sun":{"name":"Red Sun","base":"#FF3B30","dark":{"fill":"#e61614","on":"#FFFAF5","ink":"#fd7c6c","deep":"#5b0504"},"light":{"fill":"#e61614","on":"#FFFAF5","ink":"#b00508","deep":"#940305","inv":"#fd7c6c"}},"clear-sky":{"name":"Clear Sky","base":"#2196F3","dark":{"fill":"#0c77c6","on":"#FFFAF5","ink":"#4da8fb","deep":"#022f54"},"light":{"fill":"#0c77c6","on":"#FFFAF5","ink":"#025998","deep":"#0a4f85","inv":"#4da8fb"}},"sunlit-apricot":{"name":"Sunlit Apricot","base":"#F7C58B","dark":{"fill":"#F7C58B","on":"#14100D","ink":"#f7c58b","deep":"#422700"},"light":{"fill":"#F7C58B","on":"#14100D","ink":"#794d0d","deep":"#6b4305","inv":"#f7c58b"}},"coral-dusk":{"name":"Coral Dusk","base":"#FF6B6B","dark":{"fill":"#FF6B6B","on":"#14100D","ink":"#fe7b79","deep":"#5b030e"},"light":{"fill":"#FF6B6B","on":"#14100D","ink":"#ab1427","deep":"#94001b","inv":"#fe7b79"}},"berry-orchid":{"name":"Berry Orchid","base":"#D6598F","dark":{"fill":"#c2477e","on":"#FFFAF5","ink":"#f878ad","deep":"#580130"},"light":{"fill":"#c2477e","on":"#FFFAF5","ink":"#9e2360","deep":"#8b0950","inv":"#f878ad"}},"velvet-plum":{"name":"Velvet Plum","base":"#7A2E6F","dark":{"fill":"#7A2E6F","on":"#FFFAF5","ink":"#da87cb","deep":"#510049"},"light":{"fill":"#7A2E6F","on":"#FFFAF5","ink":"#7a2e6f","deep":"#762a6b","inv":"#da87cb"}},"sun-yellow":{"name":"Sun Yellow","base":"#FFD21F","dark":{"fill":"#FFD21F","on":"#14100D","ink":"#ffd21f","deep":"#392c00"},"light":{"fill":"#FFD21F","on":"#14100D","ink":"#67540a","deep":"#5d4b06","inv":"#ffd21f"}},"summit-slate":{"name":"Summit Slate","base":"#3D4B5C","dark":{"fill":"#3D4B5C","on":"#FFFAF5","ink":"#94a4b8","deep":"#222f3f"},"light":{"fill":"#3D4B5C","on":"#FFFAF5","ink":"#3d4b5c","deep":"#404e5f","inv":"#94a4b8"}},"oasis-turquoise":{"name":"Oasis Turquoise","base":"#19D3C5","dark":{"fill":"#19D3C5","on":"#14100D","ink":"#19d3c5","deep":"#003632"},"light":{"fill":"#19D3C5","on":"#14100D","ink":"#04615a","deep":"#045a53","inv":"#19d3c5"}},"canyon-cocoa":{"name":"Canyon Cocoa","base":"#7A4632","dark":{"fill":"#7A4632","on":"#FFFAF5","ink":"#d0957f","deep":"#4d1d09"},"light":{"fill":"#7A4632","on":"#FFFAF5","ink":"#7a4632","deep":"#703d2a","inv":"#d0957f"}},"frost-periwinkle":{"name":"Frost Periwinkle","base":"#B8CCE8","dark":{"fill":"#B8CCE8","on":"#14100D","ink":"#b8cce8","deep":"#1f2e44"},"light":{"fill":"#B8CCE8","on":"#14100D","ink":"#465870","deep":"#3d4e66","inv":"#b8cce8"}},"orchid-mist":{"name":"Orchid Mist","base":"#E2B8DC","dark":{"fill":"#E2B8DC","on":"#14100D","ink":"#e2b8dc","deep":"#41203d"},"light":{"fill":"#E2B8DC","on":"#14100D","ink":"#6f4b6a","deep":"#623f5e","inv":"#e2b8dc"}},"warm-cashmere":{"name":"Warm Cashmere","base":"#C9B5B3","dark":{"fill":"#C9B5B3","on":"#14100D","ink":"#c9b5b3","deep":"#392928"},"light":{"fill":"#C9B5B3","on":"#14100D","ink":"#645251","deep":"#594847","inv":"#c9b5b3"}},"burnt-orange":{"name":"Burnt Orange","base":"#BF5700","dark":{"fill":"#b95812","on":"#FFFAF5","ink":"#f38645","deep":"#4c1f02"},"light":{"fill":"#b95812","on":"#FFFAF5","ink":"#8d4007","deep":"#7c3500","inv":"#f38645"}},"caramel-glow":{"name":"Caramel Glow","base":"#FFC084","dark":{"fill":"#FFC084","on":"#14100D","ink":"#ffc084","deep":"#452500"},"light":{"fill":"#FFC084","on":"#14100D","ink":"#7d4a0b","deep":"#6f4003","inv":"#ffc084"}},"cinnamon-roast":{"name":"Cinnamon Roast","base":"#8C3E00","dark":{"fill":"#8C3E00","on":"#FFFAF5","ink":"#e48e5d","deep":"#4c1f00"},"light":{"fill":"#8C3E00","on":"#FFFAF5","ink":"#8c3e00","deep":"#7a3706","inv":"#e48e5d"}},"apple-sky":{"name":"Apple Sky","base":"#0071E3","dark":{"fill":"#0071E3","on":"#FFFAF5","ink":"#65a5fa","deep":"#002c60"},"light":{"fill":"#0071E3","on":"#FFFAF5","ink":"#0955a9","deep":"#034a98","inv":"#65a5fa"}},"linear-indigo":{"name":"Linear Indigo","base":"#5E6AD2","dark":{"fill":"#5E6AD2","on":"#FFFAF5","ink":"#8c9cfb","deep":"#1f167a"},"light":{"fill":"#5E6AD2","on":"#FFFAF5","ink":"#434bb0","deep":"#393da1","inv":"#8c9cfb"}},"linear-violet":{"name":"Linear Violet","base":"#7170FF","dark":{"fill":"#7170FF","on":"#14100D","ink":"#939afd","deep":"#260085"},"light":{"fill":"#7170FF","on":"#14100D","ink":"#4b3fcc","deep":"#3f2cb9","inv":"#939afd"}},"titanium":{"name":"Pure Titanium","base":"#8E8E93","dark":{"fill":"#8E8E93","on":"#14100D","ink":"#a2a2a7","deep":"#2d2d31"},"light":{"fill":"#8E8E93","on":"#14100D","ink":"#56565b","deep":"#4d4d51","inv":"#a2a2a7"}}}};
  // Icons and chart renderers carried forward from components/bundle.js.
  var NS = "http://www.w3.org/2000/svg";
  var root = document.documentElement;

  /* ---------- icons: 24px grid, 1.6 stroke, currentColor ---------- */
  var P = {
    grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    layers: "M12 3 3 8l9 5 9-5-9-5zM3 13l9 5 9-5M3 17.5 12 22l9-4.5",
    flow: "M6 4v6a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v4M6 4a2 2 0 1 0 0 .1M18 20a2 2 0 1 0 0 .1",
    shield: "M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5",
    history: "M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4M12 8v4.5l3 2",
    folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
    plug: "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4",
    spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18",
    search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
    bell: "M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0",
    settings: "M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4",
    plus: "M12 5v14M5 12h14",
    arrow: "M5 12h14M13 6l6 6-6 6",
    chevron: "M6 9l6 6 6-6",
    copy: "M9 9h10v10H9zM5 15V5h10",
    close: "M6 6l12 12M18 6 6 18",
    play: "M8 5v14l11-7z",
    pause: "M8 5v14M16 5v14",
    filter: "M4 6h16M7 12h10M10 18h4",
    calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
    command: "M9 9V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V9",
    clip: "M20 11.5 12 19.5a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.7 17.2a1.7 1.7 0 0 1-2.4-2.4L15 7",
    send: "M5 12h12M12 6l6 6-6 6",
    terminal: "M4 5h16v14H4zM7.5 9.5 10 12l-2.5 2.5M12.5 15h4",
    book: "M5 4h9a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4zM5 16a4 4 0 0 1 4-4h9",
    sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5",
    moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
    home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
    chart: "M4 20h16M7 16v-5M12 16V7M17 16v-8",
    list: "M9 6h11M9 12h11M9 18h11M4.5 6h.1M4.5 12h.1M4.5 18h.1",
    inbox: "M4 13l2.5-8h11L20 13v6H4zM4 13h5l1 2h4l1-2h5",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20a7.5 7.5 0 0 1 15 0",
    bolt: "M13 3 5 14h6l-1 7 8-11h-6z",
    pulse: "M3 12h4l2.5-6 5 12 2.5-6h4",
    dollar: "M12 3v18M16.5 7.5c-.8-1.4-2.4-2-4.5-2-2.6 0-4.3 1.2-4.3 3.1 0 4.6 9.1 2.3 9.1 6.9 0 2-1.9 3.2-4.8 3.2-2.2 0-4-.8-4.8-2.3",
    target: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
    check: "M5 12.5l4.5 4.5L19 7.5",
    upload: "M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3",
    github: "M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.6 2.8 5.6 3.1 5.6 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
  };
  function icon(name, size) {
    var s = Number.isFinite(size) && size > 0 ? size : 16;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (Object.hasOwn(P, name) ? P[name] : P.grid) + '"/></svg>';
  }

  /* ---------- seeded data ---------- */
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }
  function series(seed, n, bumps) {
    var r = rng(seed), out = [], i, j;
    bumps = bumps || [[0.4, 0.08, 1]];
    for (i = 0; i < n; i++) {
      var x = i / Math.max(1, n - 1), v = 0.04 + r() * 0.05;
      for (j = 0; j < bumps.length; j++) { var b = bumps[j]; v += b[2] * Math.exp(-Math.pow((x - b[0]) / b[1], 2)); }
      if (r() > 0.93) v += r() * 0.5;
      out.push(v);
    }
    return out;
  }
  var RIDGE_NAMES = [["0DTE condors", "212 fills"], ["Wheel · TSLA", "14 rolls"], ["Earnings scanner", "38 hits"], ["Broker recon", "6 runs"], ["Hedge rebalance", "9 runs"], ["Covered calls", "22 fills"], ["Everything else", "251 events"]];
  function ridgeData(seed) {
    var r = rng(seed || 7), out = [];
    for (var k = 0; k < RIDGE_NAMES.length; k++) {
      var c = 0.18 + r() * 0.6;
      out.push(series(seed * 31 + k * 7 + 3, 96, [[c, 0.03 + r() * 0.05, 0.6 + r() * 0.5], [c + 0.12 + r() * 0.2, 0.02 + r() * 0.04, r() * 0.7]]));
    }
    return out;
  }

  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function frame(host) {
    host.innerHTML = "";
    var W = Math.max(200, host.clientWidth || 640), H = Math.max(120, host.clientHeight || 260);
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img" }, host);
    return { svg: svg, W: W, H: H };
  }
  function hours(g, x0, x1, y, every) {
    for (var h = 0; h <= 24; h += every) {
      var t = el("text", { x: x0 + (x1 - x0) * h / 24, y: y, "text-anchor": "middle", class: "evo-c-axis" }, g);
      t.textContent = (h < 10 ? "0" : "") + h;
    }
  }
  // v1.9.0: the NOW pill is sized to its measured label (11px mono) and clamped inside the plot's [L, R] band.
  function nowMark(g, x, top, bottom, label, L, R) {
    var tag = el("g", { class: "evo-c-nowtag" }, g);
    var rect = el("rect", { y: top, height: 16, rx: 8 }, tag);
    var t = el("text", { y: top + 11.5, "text-anchor": "middle" }, tag); t.textContent = label;
    var measured = 0;
    try { measured = t.getComputedTextLength ? t.getComputedTextLength() : 0; } catch (e) { measured = 0; }
    var w = measured > 0 ? Math.ceil(measured) + 14 : label.length * 7 + 16;
    var lo = (L == null ? 0 : L) + w / 2, hi = (R == null ? x + w : R) - w / 2;
    var cx = hi >= lo ? Math.min(hi, Math.max(lo, x)) : x;
    rect.setAttribute("x", (cx - w / 2).toFixed(1)); rect.setAttribute("width", w);
    t.setAttribute("x", cx.toFixed(1));
    el("line", { x1: x, x2: x, y1: top + 14, y2: bottom, class: "evo-c-now" }, g);
    g.insertBefore(tag, null);
    el("circle", { cx: x, cy: bottom, r: 3, style: "fill:var(--bg);stroke:var(--ink);stroke-width:1.5" }, g);
  }

  var charts = {
    ridgelines: function (host, o) {
      var f = frame(host), svg = f.svg, W = f.W, H = f.H, data = o.data || ridgeData(o.seed || 7);
      var top = 26, bottom = H - 22, n = data.length;
      // v1.9.0: labels need about 26px per row; a phone-width or short plot drops them rather than overlapping them.
      var compact = o.compact || W < 480 || (bottom - top) / (n + 0.6) < 26;
      var L = compact ? 8 : 132, R = W - 12;
      var rowH = (bottom - top) / (n + 0.6), amp = rowH * 2.1, now = o.now == null ? 0.46 : o.now;
      var g = el("g", {}, svg);
      for (var k = 0; k < n; k++) {
        var base = top + rowH * (k + 1.4), d = "M" + L + " " + base, s = data[k];
        for (var i = 0; i < s.length; i++) { var x = L + (R - L) * i / Math.max(1, s.length - 1); d += " L" + x.toFixed(1) + " " + (base - Math.min(1.3, s[i]) * amp).toFixed(1); }
        d += " L" + R + " " + base + " Z";
        el("path", { d: d, class: "evo-c-ridge" + (k === (o.hot == null ? 4 : o.hot) ? " is-hot" : "") }, g);
        if (!compact) {
          var t = el("text", { x: 8, y: base - 4, class: "evo-c-label" }, g); t.textContent = o.labels?.[k]?.[0] || RIDGE_NAMES[k]?.[0] || 'Series ' + (k + 1);
          var u = el("text", { x: 8, y: base + 8, class: "evo-c-sub" }, g); u.textContent = (o.labels?.[k]?.[1] || RIDGE_NAMES[k]?.[1] || '').toUpperCase();
        }
      }
      hours(g, L, R, H - 6, compact ? 6 : 3);
      nowMark(g, L + (R - L) * now, 6, bottom, o.nowLabel || "NOW 11:02", L, R);
    },
    halftone: function (host, o) {
      var f = frame(host), svg = f.svg, W = f.W, H = f.H, data = o.data || ridgeData(o.seed || 7);
      var L = 12, R = W - 12, top = 26, bottom = H - 22, cols = Math.floor((R - L) / 11), rows = Math.floor((bottom - top) / 11), now = o.now == null ? 0.46 : o.now;
      var hot = o.hot == null ? 4 : o.hot, g = el("g", {}, svg), max = 0, tot = [], hv = [];
      for (var c = 0; c < cols; c++) {
        var fraction = c / Math.max(1, cols - 1), s = 0, hotValue = 0;
        for (var k = 0; k < data.length; k++) {
          var value = data[k][Math.round(fraction * (data[k].length - 1))] || 0;
          s += value;
          if (k === hot) hotValue = value;
        }
        tot.push(s); hv.push(hotValue); if (s > max) max = s;
      }
      for (c = 0; c < cols; c++) {
        var x = L + 5.5 + c * 11, filled = Math.round(tot[c] / (max || 1) * rows), hotRows = Math.max(0, Math.round(hv[c] / (max || 1) * rows * 1.6)), future = c / cols > now;
        for (var rr = 0; rr < rows; rr++) {
          var y = bottom - 5.5 - rr * 11, on = rr < filled;
          var rad = on ? (2 + 2.6 * Math.pow(1 - rr / Math.max(1, filled), 0.7)) : 1;
          var cls = "evo-c-dot" + (!on || future ? " is-ghost" : (rr < hotRows ? " is-hot" : ""));
          el("circle", { cx: x, cy: y, r: (future && on ? Math.max(1.3, rad * 0.6) : rad).toFixed(2), class: cls }, g);
        }
      }
      hours(g, L, R, H - 6, o.compact ? 6 : 3);
      nowMark(g, L + (R - L) * now, 6, bottom, o.nowLabel || "NOW 11:02", L, R);
    },
    skyline: function (host, o) {
      var f = frame(host), svg = f.svg, W = f.W, H = f.H, r = rng(o.seed || 11);
      var L = 16, R = W - 28, top = 30, bottom = H - 26, n = 24, slot = (R - L) / n, w = slot * 0.62, dx = w * 0.42, dy = w * 0.26;
      var nowH = Math.floor((o.now == null ? 0.46 : o.now) * 24), g = el("g", {}, svg);
      for (var gl = 0; gl < 4; gl++) { var yy = bottom - (bottom - top - 10) * gl / 3; el("line", { x1: L, x2: R + dx, y1: yy, y2: yy, class: "evo-c-grid", "stroke-dasharray": "1 4" }, g); }
      for (var i = 0; i < n; i++) {
        var v = 0.18 + 0.55 * Math.exp(-Math.pow((i - 10) / 4.5, 2)) + 0.35 * Math.exp(-Math.pow((i - 15) / 2.2, 2)) + r() * 0.12;
        var h = (bottom - top - dy - 10) * Math.min(1, v), x = L + i * slot, y = bottom - h;
        var bar = el("g", { class: "evo-c-bar" + (i === nowH ? " is-hot" : "") + (i > nowH ? " is-future" : "") }, g);
        el("path", { class: "evo-c-side", d: "M" + (x + w) + " " + y + " l" + dx + " " + (-dy) + " v" + h + " l" + (-dx) + " " + dy + "z" }, bar);
        el("rect", { class: "evo-c-front", x: x, y: y, width: w, height: h }, bar);
        el("path", { class: "evo-c-top", d: "M" + x + " " + y + " l" + dx + " " + (-dy) + " h" + w + " l" + (-dx) + " " + dy + "z" }, bar);
        if (i === nowH) { var t = el("text", { x: x + w / 2 + dx / 2, y: y - dy - 8, "text-anchor": "middle", class: "evo-c-axis", style: "fill:var(--ink);font-weight:600" }, g); t.textContent = Math.round(v * 412); }
      }
      hours(g, L, R, H - 6, o.compact ? 6 : 3);
    },
    heatmap: function (host, o) {
      var f = frame(host), svg = f.svg, W = f.W, H = f.H, r = rng(o.seed || 5);
      var days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"], L = o.compact ? 8 : 44, R = W - 10, top = 10, bottom = H - 22;
      var cw = (R - L) / 24, ch = (bottom - top) / 7, gap = 2.5, g = el("g", {}, svg), glow = el("g", {}, g);
      for (var d = 0; d < 7; d++) {
        if (!o.compact) { var t = el("text", { x: 4, y: top + ch * d + ch / 2 + 3.5, class: "evo-c-axis" }, g); t.textContent = days[d]; }
        for (var hr = 0; hr < 24; hr++) {
          var wk = d < 5 ? 1 : 0.35, v = wk * (0.15 + 0.85 * Math.exp(-Math.pow((hr - 10.5) / 3.2, 2)) + 0.5 * Math.exp(-Math.pow((hr - 15) / 1.6, 2))) * (0.55 + r() * 0.6);
          v = Math.max(0, Math.min(1, v));
          var fill = v < 0.5 ? "color-mix(in oklab, var(--heat-mid) " + Math.round(v * 200) + "%, var(--heat-lo))" : v < 0.92 ? "color-mix(in oklab, var(--heat-hi) " + Math.round((v - 0.5) / 0.42 * 100) + "%, var(--heat-mid))" : "var(--heat-top)";
          var x = L + hr * cw + gap / 2, y = top + d * ch + gap / 2;
          if (v >= 0.92) el("rect", { x: x - 1, y: y - 1, width: cw - gap + 2, height: ch - gap + 2, class: "evo-c-hint" }, glow);
          el("rect", { x: x, y: y, width: cw - gap, height: ch - gap, rx: 3, style: "fill:" + fill }, g);
        }
      }
      hours(g, L, R, H - 6, o.compact ? 6 : 3);
    }
  };
  function chart(host, mode, opts) {
    if (!host) return;
    opts = opts || {};
    mode = Object.hasOwn(charts, mode) ? mode : "ridgelines";
    host.dataset.evoChart = mode;
    charts[mode](host, opts);
    host.firstElementChild.setAttribute("aria-label", opts.label || mode + " activity chart");
    host._evoOpts = opts;
  }

  /* ---------- barcode sparkline ---------- */
  function barcode(node, pattern) {
    var map = { o: "", f: "f", s: "s", a: "a", e: "e", q: "q" }, html = "";
    for (var i = 0; i < pattern.length; i++) html += '<i class="' + (map[pattern[i]] || "") + '"></i>';
    node.innerHTML = html;
    node.setAttribute("role", "img");
    var fails = (pattern.match(/f/g) || []).length, slow = (pattern.match(/s/g) || []).length;
    node.setAttribute("aria-label", "Last " + pattern.length + " runs: " + fails + " failed, " + slow + " slow");
  }

  /* ---------- v1.17.0 Analytical & Planning Components ----------
     Zero-dependency vanilla runtimes for AnnotatedTrend, StageFunnel, PublishingCalendar, ConfirmCard and SparklineCell.
     All user-supplied text is assigned via textContent / SVG attributes (zero raw innerHTML with untrusted values). */
  const analyticsKit = (function () {
    const SVG_NS = "http://www.w3.org/2000/svg";
    const DAY_MS = 86400000;
    const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const DAYS_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const VALID_TONES = new Set(["accent", "ink", "muted", "positive", "caution", "negative"]);
    const instances = new WeakMap();
    let seq = 0;

    const uid = prefix => prefix + "-" + (++seq).toString(36);
    const isNum = value => typeof value === "number" && Number.isFinite(value);
    const toNum = value => (value === null || value === undefined || value === "" || typeof value === "boolean") ? null : (Number.isFinite(Number(value)) ? Number(value) : null);
    const fmtNum = value => {
      if (!isNum(value)) return "—";
      if (Math.abs(value) >= 1000) return Math.round(value).toLocaleString("en-US");
      return Number.isInteger(value) ? String(value) : value.toFixed(value < 10 ? 1 : 0).replace(/\.0$/, "");
    };
    const parseDay = value => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value ?? "").trim());
      if (!m) return null;
      const [y, mo, d] = m.slice(1).map(Number);
      const ms = Date.UTC(y, mo - 1, d);
      const check = new Date(ms);
      return check.getUTCFullYear() === y && check.getUTCMonth() === mo - 1 && check.getUTCDate() === d ? ms : null;
    };
    const isoDay = ms => {
      const d = new Date(ms);
      return String(d.getUTCFullYear()).padStart(4, "0") + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + String(d.getUTCDate()).padStart(2, "0");
    };
    const addUtcDays = (ms, days) => ms + days * DAY_MS;
    const fmtShortDay = iso => {
      const ms = parseDay(iso);
      if (ms === null) return String(iso ?? "");
      const d = new Date(ms);
      return MONTHS_SHORT[d.getUTCMonth()] + " " + d.getUTCDate();
    };
    const dom = (tag, attrs = {}, ...kids) => {
      const node = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) {
        if (v === undefined || v === null || v === false) continue;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = String(v);
        else if (k === "dataset" && typeof v === "object") {
          for (const [dk, dv] of Object.entries(v)) if (dv !== undefined && dv !== null) node.dataset[dk] = String(dv);
        } else if (v === true) node.setAttribute(k, "");
        else node.setAttribute(k, String(v));
      }
      for (const kid of kids.flat()) {
        if (kid === null || kid === undefined || kid === false) continue;
        node.append(typeof kid === "string" ? document.createTextNode(kid) : kid);
      }
      return node;
    };
    const setChildren = (parent, ...kids) => {
      parent.replaceChildren(...kids.flat().filter(k => k !== null && k !== undefined && k !== false));
    };
    const appendChildren = (parent, ...kids) => {
      parent.append(...kids.flat().filter(k => k !== null && k !== undefined && k !== false));
    };
    const SENSITIVE_NUMERIC_KEYS = new Set([
      "value", "count", "total", "metric", "views", "clones", "stars",
      "impressions", "clicks", "delta", "amount", "revenue", "ratio", "percent", "pct"
    ]);
    // Identifier, date and enum keys keep their string values in Discreet payloads; every other string is user-facing text
    // (label, title, summary, detail, body, note, meta, subtitle, badge, caption, slot, ...) and has its numbers masked.
    const ID_KEYS = new Set([
      "id", "ids", "key", "keys", "date", "from", "to", "kind", "status", "type", "unit", "tone",
      "seriesId", "mode", "view", "state", "action", "href", "url", "topicId", "itemId"
    ]);
    const PRESERVE_NUM_KEYS = new Set(["index"]);
    const isIdKey = key => ID_KEYS.has(key) || /[a-z](?:Id|Ids|Key|Keys)$/.test(key);
    const normalizeMaskText = v => (typeof v === "string" && v.length ? v : "•••");
    const mergeInit = (defaults, options) => {
      const out = { ...defaults };
      if (options && typeof options === "object") {
        for (const [k, v] of Object.entries(options)) if (v !== undefined) out[k] = v;
      }
      return out;
    };
    const mergeUpdate = (defaults, current, next) => {
      const out = { ...current };
      if (next && typeof next === "object") {
        for (const [k, v] of Object.entries(next)) {
          out[k] = v === undefined ? (Object.hasOwn(defaults, k) ? defaults[k] : undefined) : v;
        }
      }
      return out;
    };
    // Valid ISO dates/timestamps survive; every other embedded number (including invalid date-shaped or currency-attached runs) is masked.
    const NUMERIC_TEXT = /(?<![A-Za-z\d])\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?(?![\d:])|[$€£¥]?\d[\d,.]*(?:%|[kKMB](?![a-zA-Z]))?/g;
    const isValidIsoToken = m => {
      if (parseDay(m.slice(0, 10)) === null) return false;
      if (m.length === 10) return true;
      const t = /^\d{4}-\d{2}-\d{2}T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(?:Z|[+-](\d{2}):?(\d{2}))?$/.exec(m);
      if (!t) return false;
      const hh = Number(t[1]), mm = Number(t[2]), ss = t[3] ? Number(t[3]) : 0;
      if (hh > 23 || mm > 59 || ss > 59) return false;
      if (t[4] !== undefined && (Number(t[4]) > 23 || Number(t[5]) > 59)) return false;
      return true;
    };
    const maskNumericText = (text, maskText) => {
      if (text === null || text === undefined) return text;
      const mask = normalizeMaskText(maskText);
      return String(text).replace(NUMERIC_TEXT, m => (isValidIsoToken(m) ? m : mask));
    };
    /* masked=false deep-copies. masked=true nulls every number (except index), masks numbers inside every user-facing
       string, and keeps identifier/date/enum strings and booleans. Callback arguments and CustomEvent.detail share it. */
    const sanitizeDiscreetData = (input, masked, maskText, seen = new WeakSet(), key = "") => {
      if (input === null || input === undefined) return input;
      const mask = normalizeMaskText(maskText);
      if (masked) {
        if (typeof input === "number" || typeof input === "bigint") return PRESERVE_NUM_KEYS.has(key) && typeof input === "number" ? input : null;
        if (typeof input === "string") return SENSITIVE_NUMERIC_KEYS.has(key) ? null : isIdKey(key) ? input : maskNumericText(input, mask);
      }
      if (typeof input !== "object") return input;
      if (seen.has(input)) return Array.isArray(input) ? [] : {};
      seen.add(input);
      if (Array.isArray(input)) return input.map(v => sanitizeDiscreetData(v, masked, mask, seen, key));
      const out = {};
      for (const [k, v] of Object.entries(input)) out[k] = sanitizeDiscreetData(v, masked, mask, seen, k);
      return out;
    };
    const svgEl = (tag, attrs = {}, parent = null) => {
      const node = document.createElementNS(SVG_NS, tag);
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== undefined && v !== null) node.setAttribute(k, String(v));
      }
      if (parent) parent.appendChild(node);
      return node;
    };
    const safeJson = raw => {
      if (!raw || typeof raw !== "string") return null;
      try { const v = JSON.parse(raw); return v && typeof v === "object" ? v : null; } catch { return null; }
    };
    const dispatch = (node, type, detail) => {
      try { node.dispatchEvent(new CustomEvent(type, { bubbles: true, detail })); } catch { /* Host listener errors stay isolated. */ }
    };
    const clearInstance = host => {
      instances.get(host)?.destroy?.();
    };
    const setInstance = (host, ctrl) => {
      const prev = instances.get(host);
      if (prev && prev !== ctrl) prev.destroy?.();
      instances.set(host, ctrl);
      return ctrl;
    };

    /* ========== 1. AnnotatedTrend: Evo.annotatedTrend(host, options) ========== */
    function annotatedTrend(host, options = {}) {
      if (!host || typeof host.replaceChildren !== "function") return null;
      clearInstance(host);
      const DEFAULTS = {
        label: "Trend", summary: "", from: null, to: null, today: null, todayLabel: "Today",
        discreet: false, maskText: "•••", view: "chart", height: 184,
        series: [], windows: [], events: [], onSelect: null
      };
      let cfg = mergeInit(DEFAULTS, options);
      let selectedId = null;
      let destroyed = false;
      const rootId = uid("evo-trend");
      const wrap = dom("section", { class: "evo-trend", "aria-label": cfg.label });
      let resizeObserver = null;

      // Widget-level Discreet masks 100% of records; otherwise only records flagged sensitive: true are masked.
      const isSeriesMasked = s => Boolean(cfg.discreet) || s?.sensitive === true;
      const isEventMasked = e => Boolean(cfg.discreet) || e?.sensitive === true;
      const valText = (value, masked, mask = normalizeMaskText(cfg.maskText)) => {
        if (value === null) return "—";
        return masked ? mask : fmtNum(value);
      };

      function collectDates() {
        const list = [];
        for (const s of cfg.series || []) for (const p of s?.points || []) { const ms = parseDay(p?.date); if (ms !== null) list.push(ms); }
        for (const e of cfg.events || []) { const ms = parseDay(e?.date); if (ms !== null) list.push(ms); }
        for (const w of cfg.windows || []) { const a = parseDay(w?.from), b = parseDay(w?.to); if (a !== null) list.push(a); if (b !== null) list.push(b); }
        const t = parseDay(cfg.today);
        if (t !== null) list.push(t);
        const explicitFrom = parseDay(cfg.from);
        const explicitTo = parseDay(cfg.to);
        if (explicitFrom !== null) list.push(explicitFrom);
        if (explicitTo !== null) list.push(explicitTo);
        if (!list.length) return { fromMs: null, toMs: null, days: [] };
        const fromMs = explicitFrom !== null ? explicitFrom : Math.min(...list);
        const toMs = explicitTo !== null ? explicitTo : Math.max(...list);
        const start = Math.min(fromMs, toMs);
        const end = Math.max(fromMs, toMs);
        const spanDays = Math.min(366, Math.round((end - start) / DAY_MS));
        const days = [];
        for (let i = 0; i <= spanDays; i++) days.push(isoDay(addUtcDays(start, i)));
        return { fromMs: start, toMs: addUtcDays(start, spanDays), days };
      }

      function render(opts = {}) {
        if (destroyed) return;
        const doc = host.ownerDocument || document;
        const active = doc.activeElement;
        const activeInWrap = Boolean(active && wrap.contains(active));
        const focusView = opts.focusView || (activeInWrap ? active.getAttribute("data-trend-view") : null);
        const focusPinId = !focusView && activeInWrap ? active.getAttribute("data-pin-id") : null;
        const seriesList = Array.isArray(cfg.series) ? cfg.series.filter(Boolean) : [];
        const eventsList = Array.isArray(cfg.events) ? cfg.events.filter(e => e && parseDay(e.date) !== null) : [];
        const windowsList = Array.isArray(cfg.windows) ? cfg.windows.filter(w => w && parseDay(w.from) !== null && parseDay(w.to) !== null) : [];
        const { fromMs, toMs, days } = collectDates();
        const discreet = Boolean(cfg.discreet);
        const mask = normalizeMaskText(cfg.maskText);
        const showText = text => (discreet ? maskNumericText(text, mask) : text);
        const trendLabel = showText(String(cfg.label ?? ""));
        const view = cfg.view === "table" ? "table" : "chart";

        // Normalize series points into day maps so explicit nulls stay gaps and missing days are never zero-filled.
        const normSeries = seriesList.map((s, idx) => {
          const map = new Map();
          const gaps = new Set();
          for (const p of s.points || []) {
            if (!p || parseDay(p.date) === null) continue;
            const n = toNum(p.value);
            if (n === null) { map.set(p.date, null); gaps.add(p.date); }
            else map.set(p.date, n);
          }
          const tone = VALID_TONES.has(s.tone) ? s.tone : (idx === 0 ? "accent" : idx === 1 ? "ink" : "muted");
          const masked = isSeriesMasked(s);
          const rawLabel = String(s.label || ("Series " + (idx + 1)));
          return {
            id: s.id || "s" + idx, label: masked ? maskNumericText(rawLabel, mask) : rawLabel,
            kind: s.kind === "bars" ? "bars" : "line", tone, masked, map, gaps
          };
        });

        // Masked series scale against their own peak so their height never reveals values on the open axis.
        let maxOpen = 0, maxMasked = 0, totalGaps = 0;
        for (const s of normSeries) {
          totalGaps += s.gaps.size;
          for (const v of s.map.values()) {
            if (!isNum(v)) continue;
            if (s.masked) maxMasked = Math.max(maxMasked, v);
            else maxOpen = Math.max(maxOpen, v);
          }
        }
        const anyOpen = normSeries.some(s => !s.masked);
        const yMax = maxOpen > 0 ? maxOpen : 1;
        const yMaxMasked = maxMasked > 0 ? maxMasked : 1;
        const axisMasked = discreet || !anyOpen;

        const autoSummary = days.length
          ? (fmtShortDay(days[0]) + " – " + fmtShortDay(days.at(-1))
            + (eventsList.length ? " · " + eventsList.length + (eventsList.length === 1 ? " event pin" : " event pins") : "")
            + (totalGaps ? " · " + totalGaps + (totalGaps === 1 ? " missing bucket" : " missing buckets") : "")
            + (discreet ? " · Totals hidden in Discreet mode" : ""))
          : "No dated records in snapshot.";
        const visibleSummary = discreet && cfg.summary
          ? maskNumericText(cfg.summary, mask)
          : (cfg.summary || autoSummary);

        wrap.setAttribute("aria-label", trendLabel);
        wrap.dataset.discreet = String(discreet);
        wrap.dataset.view = view;

        const head = dom("div", { class: "evo-trend__head" });
        const titles = dom("div", { class: "evo-trend__titles" },
          dom("h3", { class: "evo-trend__title", id: rootId + "-title", text: trendLabel }),
          dom("p", { class: "evo-trend__summary", text: visibleSummary })
        );
        const controls = dom("div", { class: "evo-trend__controls" });
        if (discreet) controls.append(dom("span", { class: "evo-trend__discreet", text: "Discreet" }));
        const toggleGroup = dom("div", { class: "evo-presets", role: "group", "aria-label": "Display mode" });
        for (const [mode, text] of [["chart", "Chart"], ["table", "Table"]]) {
          const btn = dom("button", {
            type: "button", class: "evo-preset", "data-evo-controlled": "",
            "aria-pressed": String(view === mode), "data-trend-view": mode, text
          });
          btn.addEventListener("click", () => { cfg.view = mode; render({ focusView: mode }); });
          toggleGroup.append(btn);
        }
        controls.append(toggleGroup);
        head.append(titles, controls);

        const detailEl = dom("output", { class: "evo-trend__detail", "aria-live": "polite" });
        const plotBox = dom("div", { class: "evo-trend__plot", hidden: view === "table" });

        // Build SVG chart.
        const W = Math.max(300, Math.round(host.clientWidth || 620) - 24);
        const H = Math.max(130, Number(cfg.height) || 184);
        const bandSpace = windowsList.length ? windowsList.length * 16 + 8 : 6;
        const L = 44, R = W - 12, top = 12 + bandSpace, bottom = H - 38;
        const span = Math.max(1, days.length - 1);
        const xOf = iso => {
          const ms = parseDay(iso);
          if (ms === null || fromMs === null) return L;
          const idx = Math.round((ms - fromMs) / DAY_MS);
          return L + (R - L) * (span === 0 ? 0.5 : idx / span);
        };
        const yOf = (val, masked = false) => bottom - (bottom - top) * Math.max(0, Math.min(1, val / (masked ? yMaxMasked : yMax)));

        const chartAria = trendLabel + ". " + visibleSummary + (discreet ? " Numeric values masked." : "");
        const svg = svgEl("svg", {
          class: "evo-trend__svg", viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": chartAria
        });

        // Horizontal Y grid & ticks.
        for (let step = 0; step <= 2; step++) {
          const frac = step / 2;
          const y = bottom - (bottom - top) * frac;
          svgEl("line", { x1: L, x2: R, y1: y.toFixed(1), y2: y.toFixed(1), class: step === 0 ? "evo-trend__baseline" : "evo-trend__grid" }, svg);
          const tickText = axisMasked ? mask : fmtNum(yMax * frac);
          const tick = svgEl("text", { x: L - 6, y: (y + 3.5).toFixed(1), "text-anchor": "end", class: "evo-trend__axis" }, svg);
          tick.textContent = tickText;
        }

        // Observation window bands.
        windowsList.forEach((w, idx) => {
          const x0 = Math.max(L, xOf(w.from));
          const x1 = Math.min(R, xOf(w.to));
          const y = 6 + idx * 16;
          svgEl("rect", { x: x0.toFixed(1), y, width: Math.max(8, x1 - x0).toFixed(1), height: 10, rx: 3, class: "evo-trend__band" }, svg);
          const lbl = svgEl("text", { x: (x0 + 4).toFixed(1), y: y + 8.5, class: "evo-trend__band-label" }, svg);
          lbl.textContent = showText(String(w.label || ""));
        });

        // X-axis date ticks (evenly spaced, max 6 labels to stay legible at 390px).
        if (days.length) {
          const tickCount = Math.min(days.length, W < 420 ? 4 : 6);
          const step = tickCount > 1 ? (days.length - 1) / (tickCount - 1) : 1;
          const seenTick = new Set();
          for (let i = 0; i < tickCount; i++) {
            const d = days[Math.round(i * step)];
            if (!d || seenTick.has(d)) continue;
            seenTick.add(d);
            const x = xOf(d);
            svgEl("line", { x1: x.toFixed(1), x2: x.toFixed(1), y1: top, y2: bottom, class: "evo-trend__grid" }, svg);
            const t = svgEl("text", { x: x.toFixed(1), y: H - 6, "text-anchor": i === 0 ? "start" : i === tickCount - 1 ? "end" : "middle", class: "evo-trend__axis" }, svg);
            t.textContent = fmtShortDay(d);
          }
        }

        // Today marker.
        if (cfg.today && parseDay(cfg.today) !== null) {
          const tx = xOf(cfg.today);
          svgEl("line", { x1: tx.toFixed(1), x2: tx.toFixed(1), y1: top, y2: bottom + 14, class: "evo-trend__today" }, svg);
          const tt = svgEl("text", { x: Math.min(R - 4, tx - 4).toFixed(1), y: top + 10, "text-anchor": "end", class: "evo-trend__today-label" }, svg);
          tt.textContent = showText(String(cfg.todayLabel || "Today"));
        }

        const focusables = [];
        const announceSelect = (rawPayload, node) => {
          const payload = rawPayload.masked ? sanitizeDiscreetData(rawPayload, true, mask) : rawPayload;
          selectedId = payload.id || (payload.date + ":" + (payload.seriesId || payload.type));
          for (const el of focusables) el.setAttribute("aria-pressed", String(el === node));
          if (payload.type === "event") {
            detailEl.textContent = fmtShortDay(payload.date) + " · " + payload.event.label + (payload.event.detail ? " — " + payload.event.detail : "");
          } else {
            const valueStr = payload.masked ? mask : (payload.value === null ? "not recorded" : fmtNum(payload.value));
            detailEl.textContent = fmtShortDay(payload.date) + " · " + payload.seriesLabel + ": " + valueStr;
          }
          dispatch(host, "evo:trend-select", payload);
          try { cfg.onSelect?.(payload); } catch { /* Host callback isolated. */ }
        };

        // Render series (bars first, then lines + points + explicit gaps).
        const barW = Math.max(4, Math.min(18, (R - L) / Math.max(days.length, 1) * 0.56));
        for (const s of normSeries) {
          // Explicit missing-bucket gaps.
          for (const gDate of s.gaps) {
            const gx = xOf(gDate);
            const gGroup = svgEl("g", { class: "evo-trend__gap-group", "data-gap-date": gDate }, svg);
            svgEl("rect", { x: (gx - barW / 2).toFixed(1), y: top, width: barW.toFixed(1), height: (bottom - top).toFixed(1), class: "evo-trend__gap" }, gGroup);
            svgEl("line", { x1: (gx - 3).toFixed(1), x2: (gx + 3).toFixed(1), y1: (bottom - 5).toFixed(1), y2: (bottom - 5).toFixed(1), class: "evo-trend__gap-mark" }, gGroup);
            const title = svgEl("title", {}, gGroup);
            title.textContent = fmtShortDay(gDate) + " · " + s.label + ": missing bucket (not collected)";
          }

          if (s.kind === "bars") {
            for (const d of days) {
              const v = s.map.get(d);
              if (!isNum(v)) continue;
              const bx = xOf(d);
              const by = yOf(v, s.masked);
              const bh = Math.max(v === 0 ? 2 : 3, bottom - by);
              const ptId = s.id + ":" + d;
              const g = svgEl("g", {
                class: "evo-trend__point", tabindex: "0", role: "button",
                "aria-pressed": String(selectedId === ptId),
                "aria-label": fmtShortDay(d) + " · " + s.label + ": " + valText(v, s.masked)
              }, svg);
              svgEl("rect", { x: (bx - barW / 2).toFixed(1), y: (bottom - bh).toFixed(1), width: barW.toFixed(1), height: bh.toFixed(1), class: "evo-trend__bar", "data-tone": s.tone }, g);
              const title = svgEl("title", {}, g);
              title.textContent = fmtShortDay(d) + " · " + s.label + ": " + valText(v, s.masked);
              const payload = { type: "point", id: ptId, date: d, seriesId: s.id, seriesLabel: s.label, value: s.masked ? null : v, masked: s.masked };
              g.addEventListener("click", () => announceSelect(payload, g));
              g.addEventListener("keydown", ev => {
                if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); announceSelect(payload, g); }
              });
              focusables.push(g);
            }
          } else {
            // Line segments break at explicit null gaps!
            let seg = "";
            for (const d of days) {
              if (!s.map.has(d)) continue;
              const v = s.map.get(d);
              if (!isNum(v)) {
                if (seg) { svgEl("path", { d: seg, class: "evo-trend__line", "data-tone": s.tone }, svg); seg = ""; }
                continue;
              }
              const px = xOf(d).toFixed(1), py = yOf(v, s.masked).toFixed(1);
              seg += (seg ? " L" : "M") + px + " " + py;
            }
            if (seg) svgEl("path", { d: seg, class: "evo-trend__line", "data-tone": s.tone }, svg);

            for (const d of days) {
              const v = s.map.get(d);
              if (!isNum(v)) continue;
              const px = xOf(d), py = yOf(v, s.masked);
              const ptId = s.id + ":" + d;
              const g = svgEl("g", {
                class: "evo-trend__point", tabindex: "0", role: "button",
                "aria-pressed": String(selectedId === ptId),
                "aria-label": fmtShortDay(d) + " · " + s.label + ": " + valText(v, s.masked)
              }, svg);
              svgEl("circle", { cx: px.toFixed(1), cy: py.toFixed(1), r: "10", fill: "transparent" }, g);
              svgEl("circle", { cx: px.toFixed(1), cy: py.toFixed(1), r: "3.5", class: "evo-trend__point-dot", "data-tone": s.tone }, g);
              const title = svgEl("title", {}, g);
              title.textContent = fmtShortDay(d) + " · " + s.label + ": " + valText(v, s.masked);
              const payload = { type: "point", id: ptId, date: d, seriesId: s.id, seriesLabel: s.label, value: s.masked ? null : v, masked: s.masked };
              g.addEventListener("click", () => announceSelect(payload, g));
              g.addEventListener("keydown", ev => {
                if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); announceSelect(payload, g); }
              });
              focusables.push(g);
            }
          }
        }

        // Clickable & keyboard-focusable event pins along bottom rail.
        const pinOffsets = new Map();
        for (const evItem of eventsList) {
          const count = pinOffsets.get(evItem.date) || 0;
          pinOffsets.set(evItem.date, count + 1);
          const px = xOf(evItem.date) + count * 10;
          const py = bottom + 13;
          const pinId = String(evItem.id || ("pin-" + evItem.date + "-" + count));
          const evMasked = isEventMasked(evItem);
          const pinText = String(evItem.label || "Event");
          const pinLabel = fmtShortDay(evItem.date) + " · " + (evMasked ? maskNumericText(pinText, mask) : pinText);
          const pin = svgEl("g", {
            class: "evo-trend__pin", tabindex: "0", role: "button",
            "data-pin-id": pinId, "data-kind": String(evItem.kind || "post"),
            "aria-pressed": String(selectedId === pinId),
            "aria-label": pinLabel
          }, svg);
          svgEl("line", { x1: px.toFixed(1), x2: px.toFixed(1), y1: top, y2: (py - 5).toFixed(1), class: "evo-trend__pin-stem" }, pin);
          svgEl("circle", { cx: px.toFixed(1), cy: py, r: "11", fill: "transparent" }, pin);
          svgEl("circle", { cx: px.toFixed(1), cy: py, r: "4.5", class: "evo-trend__pin-dot" }, pin);
          const title = svgEl("title", {}, pin);
          title.textContent = pinLabel;
          const payload = { type: "event", id: pinId, date: evItem.date, event: sanitizeDiscreetData(evItem, false, mask), masked: evMasked };
          pin.addEventListener("click", () => announceSelect(payload, pin));
          pin.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); announceSelect(payload, pin); }
          });
          focusables.push(pin);
        }

        // Arrow navigation across interactive SVG pins & points.
        svg.addEventListener("keydown", e => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          const idx = focusables.indexOf(document.activeElement);
          if (idx < 0 || !focusables.length) return;
          e.preventDefault();
          const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + focusables.length) % focusables.length;
          focusables[nextIdx].focus();
        });

        plotBox.append(svg);

        // Accessible data table view.
        const tableWrap = dom("div", { class: "evo-trend__table evo-scroll-x", role: "region", "aria-label": trendLabel + " data table", tabindex: "0", hidden: view !== "table" });
        const table = dom("table", { class: "evo-table" });
        const thead = dom("thead", {},
          dom("tr", {},
            dom("th", { scope: "col", text: "Date" }),
            ...normSeries.map(s => dom("th", { scope: "col", class: "num", text: s.label })),
            ...(eventsList.length ? [dom("th", { scope: "col", text: "Events" })] : [])
          )
        );
        const tbody = dom("tbody");
        const eventsByDay = new Map();
        for (const evItem of eventsList) {
          const arr = eventsByDay.get(evItem.date) || [];
          arr.push(evItem);
          eventsByDay.set(evItem.date, arr);
        }
        const tableDays = days.filter(d => normSeries.some(s => s.map.has(d)) || eventsByDay.has(d));
        for (const d of (tableDays.length ? tableDays : days)) {
          const row = dom("tr", {}, dom("th", { scope: "row", class: "evo-mono", text: d }));
          for (const s of normSeries) {
            const v = s.map.has(d) ? s.map.get(d) : null;
            const td = dom("td", { class: "num" });
            if (v === null) {
              td.textContent = "—";
              td.setAttribute("aria-label", "not recorded");
            } else {
              td.textContent = valText(v, s.masked);
              if (s.masked) td.setAttribute("aria-label", "hidden in Discreet mode");
            }
            row.append(td);
          }
          if (eventsList.length) {
            const evs = eventsByDay.get(d) || [];
            row.append(dom("td", { text: evs.length ? evs.map(e => isEventMasked(e) ? maskNumericText(e.label, mask) : e.label).join("; ") : "—" }));
          }
          tbody.append(row);
        }
        table.append(thead, tbody);
        tableWrap.append(table);

        // Legend.
        const legend = dom("div", { class: "evo-trend__legend" });
        for (const s of normSeries) {
          legend.append(dom("span", { class: "evo-trend__legend-item" },
            dom("i", { class: "evo-trend__swatch", dataset: { tone: s.tone }, "aria-hidden": "true" }),
            s.label
          ));
        }
        if (totalGaps > 0) {
          legend.append(dom("span", { class: "evo-trend__legend-item" },
            dom("i", { class: "evo-trend__swatch evo-trend__swatch--gap", "aria-hidden": "true" }),
            "Missing bucket (not collected)"
          ));
        }

        setChildren(wrap, head, plotBox, tableWrap, legend, detailEl);
        if (host.firstElementChild !== wrap || host.childNodes.length !== 1) host.replaceChildren(wrap);
        if (focusView) {
          wrap.querySelector('[data-trend-view="' + String(focusView).replace(/"/g, "") + '"]')?.focus?.({ preventScroll: true });
        } else if (focusPinId && view === "chart") {
          wrap.querySelector('[data-pin-id="' + String(focusPinId).replace(/"/g, "") + '"]')?.focus?.({ preventScroll: true });
        }
      }

      const ctrl = {
        element: wrap,
        update(next = {}) { cfg = mergeUpdate(DEFAULTS, cfg, next); render(); },
        setDiscreet(on) { cfg.discreet = Boolean(on); render(); },
        setView(mode) { cfg.view = mode === "table" ? "table" : "chart"; render(); },
        select(id) {
          selectedId = id;
          render();
          wrap.querySelector('[data-pin-id="' + String(id).replace(/"/g, "") + '"]')?.focus?.();
        },
        destroy() {
          if (destroyed) return;
          destroyed = true;
          resizeObserver?.disconnect();
          if (instances.get(host) === ctrl) {
            instances.delete(host);
            host.replaceChildren();
          }
        }
      };
      setInstance(host, ctrl);
      if (window.ResizeObserver) {
        let lastW = host.clientWidth;
        resizeObserver = new window.ResizeObserver(() => {
          if (destroyed || !host.isConnected) return;
          if (Math.abs((host.clientWidth || 0) - lastW) > 12) { lastW = host.clientWidth; render(); }
        });
        resizeObserver.observe(host);
      }
      render();
      return ctrl;
    }

    /* ========== 2. StageFunnel: Evo.stageFunnel(host, options) ========== */
    function stageFunnel(host, options = {}) {
      if (!host || typeof host.replaceChildren !== "function") return null;
      clearInstance(host);
      const DEFAULTS = {
        label: "Adoption funnel", scaleLabel: "", discreet: false, maskText: "•••",
        selectable: false, sampleVerdict: null, stages: [], onSelect: null
      };
      let cfg = mergeInit(DEFAULTS, options);
      let destroyed = false;
      const wrap = dom("section", { class: "evo-funnel" });

      function render() {
        if (destroyed) return;
        const stages = Array.isArray(cfg.stages) ? cfg.stages.filter(Boolean) : [];
        const discreet = Boolean(cfg.discreet);
        const mask = normalizeMaskText(cfg.maskText);
        const showText = text => (discreet ? maskNumericText(text, mask) : text);
        // Widget-level Discreet masks 100% of stages; otherwise only stages flagged sensitive: true are masked.
        const isMasked = s => discreet || s?.sensitive === true;
        // Masked and open stages scale against separate peaks so a masked bar never reveals its value next to an open one.
        const peak = masked => {
          const vals = stages
            .filter(s => s.status !== "not-collected" && isMasked(s) === masked)
            .map(s => toNum(s.value))
            .filter(isNum);
          return vals.length ? Math.max(...vals) : 0;
        };
        const maxOpen = peak(false), maxMasked = peak(true);
        const funnelLabel = showText(String(cfg.label ?? ""));

        wrap.setAttribute("aria-label", funnelLabel);
        wrap.dataset.discreet = String(discreet);

        const head = dom("div", { class: "evo-funnel__head" },
          dom("h3", { class: "evo-funnel__title", text: funnelLabel }),
          cfg.scaleLabel ? dom("span", { class: "evo-funnel__scale", text: showText(String(cfg.scaleLabel)) }) : null
        );

        let verdictEl = null;
        if (cfg.sampleVerdict && cfg.sampleVerdict.label) {
          const st = String(cfg.sampleVerdict.state || "too-early");
          verdictEl = dom("div", { class: "evo-funnel__verdict", role: "status", dataset: { state: st } },
            dom("span", { class: "evo-funnel__verdict-label", text: showText(String(cfg.sampleVerdict.label)) }),
            cfg.sampleVerdict.detail ? dom("span", { text: " · " + showText(String(cfg.sampleVerdict.detail)) }) : null
          );
        }

        const list = dom("ol", { class: "evo-funnel__list" });
        let prevStage = null;

        stages.forEach((stage, idx) => {
          const val = stage.status === "not-collected" ? null : toNum(stage.value);
          const uncollected = stage.status === "not-collected" || val === null;
          const masked = isMasked(stage);
          const maxVal = masked ? maxMasked : maxOpen;
          const pct = (!uncollected && maxVal > 0) ? Math.min(100, Math.max(val > 0 ? 2 : 0, (val / maxVal) * 100)) : 0;
          const rawLabel = String(stage.label || ("Stage " + (idx + 1)));
          const stageLabel = masked ? maskNumericText(rawLabel, mask) : rawLabel;

          let ratioText = "";
          let inverted = Boolean(stage.inverted);
          if (!uncollected && prevStage && prevStage.val !== null && prevStage.val > 0) {
            const ratio = val / prevStage.val;
            if (ratio > 1) inverted = true;
            if (masked || prevStage.masked) {
              ratioText = mask + " vs " + prevStage.label;
            } else if (ratio > 1) {
              ratioText = ratio.toFixed(1).replace(/\.0$/, "") + "× " + prevStage.label;
            } else {
              ratioText = Math.round(ratio * 100) + "% of " + prevStage.label;
            }
          }

          const item = dom("li", {
            class: "evo-funnel__item",
            dataset: { step: String(Math.min(idx, 3)), status: uncollected ? "not-collected" : (stage.status || "normal"), inverted: String(inverted) }
          });

          const rowTag = cfg.selectable ? "button" : "div";
          const row = dom(rowTag, {
            class: "evo-funnel__row" + (cfg.selectable ? " evo-funnel__row--interactive" : ""),
            ...(cfg.selectable ? { type: "button" } : {})
          });
          const observedText = stage.observedAt ? (masked ? maskNumericText(stage.observedAt, mask) : stage.observedAt) : "";
          const labelBox = dom("span", { class: "evo-funnel__label" },
            dom("span", { text: stageLabel }),
            observedText ? dom("small", { text: "Observed " + observedText }) : null
          );

          const track = dom("div", {
            class: "evo-funnel__track" + (uncollected ? " evo-funnel__track--uncollected" : ""),
            role: "img",
            "aria-label": uncollected
              ? (stageLabel + ": not collected")
              : masked
                ? (stageLabel + ": hidden in Discreet mode")
                : (stageLabel + ": " + fmtNum(val) + (stage.unit ? " " + stage.unit : ""))
          });
          if (!uncollected) {
            const fill = dom("span", { class: "evo-funnel__fill" });
            fill.style.width = pct.toFixed(1) + "%";
            track.append(fill);
          }

          const valEl = dom("span", {
            class: "evo-funnel__value" + (uncollected ? " evo-funnel__value--missing" : ""),
            text: uncollected ? "—" : masked ? mask : (fmtNum(val) + (stage.unit ? " " + stage.unit : ""))
          });
          if (uncollected) valEl.setAttribute("aria-label", "not recorded");
          else if (masked) valEl.setAttribute("aria-label", "hidden in Discreet mode");

          row.append(labelBox, track, valEl);
          if (cfg.selectable) {
            row.addEventListener("click", () => {
              const displayValue = uncollected ? "—" : masked ? mask : (fmtNum(val) + (stage.unit ? " " + stage.unit : ""));
              const rawDetail = {
                id: stage.id || String(idx),
                stage: sanitizeDiscreetData(stage, false, mask),
                value: masked ? null : val,
                displayValue,
                masked,
                index: idx,
                inverted,
                uncollected
              };
              const detail = masked ? sanitizeDiscreetData(rawDetail, true, mask) : rawDetail;
              dispatch(host, "evo:funnel-select", detail);
              try { cfg.onSelect?.(detail); } catch { /* Host callback isolated. */ }
            });
          }
          item.append(row);

          const meta = dom("div", { class: "evo-funnel__meta" });
          if (uncollected) {
            meta.append(dom("span", { class: "evo-funnel__uncollected-tag", text: "Not collected" }));
          } else if (ratioText) {
            meta.append(dom("span", { class: "evo-funnel__ratio", text: ratioText }));
          }
          if (inverted && !uncollected) {
            meta.append(dom("span", {
              class: "evo-funnel__flag", role: "note",
              text: masked ? maskNumericText(stage.invertedLabel || "Inverted ratio · likely automation", mask) : (stage.invertedLabel || "Inverted ratio · likely automation")
            }));
          }
          if (stage.status === "aged" && !uncollected) {
            meta.append(dom("span", { class: "evo-funnel__flag", text: "Aged telemetry" }));
          }
          if (stage.note) meta.append(dom("span", { text: masked ? maskNumericText(stage.note, mask) : stage.note }));
          if (meta.childNodes.length) item.append(meta);

          list.append(item);
          if (!uncollected) prevStage = { label: stageLabel, val, masked };
        });

        setChildren(wrap, head, verdictEl, list);
        if (host.firstElementChild !== wrap || host.childNodes.length !== 1) host.replaceChildren(wrap);
      }

      const ctrl = {
        element: wrap,
        update(next = {}) { cfg = mergeUpdate(DEFAULTS, cfg, next); render(); },
        setDiscreet(on) { cfg.discreet = Boolean(on); render(); },
        destroy() {
          if (destroyed) return;
          destroyed = true;
          if (instances.get(host) === ctrl) {
            instances.delete(host);
            host.replaceChildren();
          }
        }
      };
      setInstance(host, ctrl);
      render();
      return ctrl;
    }

    /* ========== 3. PublishingCalendar: Evo.publishingCalendar(host, options) ========== */
    function publishingCalendar(host, options = {}) {
      if (!host || typeof host.replaceChildren !== "function") return null;
      clearInstance(host);
      const now = new Date();
      const fallbackToday = isoDay(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
      const DEFAULTS = {
        label: "Publishing calendar", view: "month", today: fallbackToday, timezoneLabel: "CT",
        year: null, month: null, cadenceDays: [2, 4], slots: null, items: [],
        filter: "all", query: "", discreet: false, maskText: "•••", onSelect: null
      };
      let cfg = mergeInit(DEFAULTS, options);
      const todayMs = parseDay(cfg.today) ?? parseDay(fallbackToday);
      const todayDate = new Date(todayMs);
      let cursorMs = (Number.isInteger(cfg.year) && Number.isInteger(cfg.month))
        ? Date.UTC(cfg.year, cfg.month - 1, 1)
        : todayMs;
      let focusDayIso = isoDay(cursorMs);
      let selectedDayIso = null;
      let destroyed = false;
      const wrap = dom("section", { class: "evo-pubcal" });

      const KIND_LABELS = {
        published: "Published", planned: "Planned", due: "Prep due",
        "saved-plan": "Saved plan", conflict: "Conflict"
      };
      const FILTERS = [
        ["all", "All"], ["published", "Published"], ["planned", "Planned"],
        ["due", "Prep due"], ["saved-plan", "Saved plan"], ["conflict", "Conflicts"]
      ];

      function isCadenceDay(iso, ms) {
        if (Array.isArray(cfg.slots)) return cfg.slots.includes(iso);
        const days = Array.isArray(cfg.cadenceDays) ? cfg.cadenceDays : [2, 4];
        return days.includes(new Date(ms).getUTCDay());
      }

      function render(restoreFocusIso = null, restoreFocusSelector = null, scrollFocus = false) {
        if (destroyed) return;
        const view = cfg.view === "week" ? "week" : "month";
        const discreet = Boolean(cfg.discreet);
        const mask = normalizeMaskText(cfg.maskText);
        const showText = text => (discreet ? maskNumericText(text, mask) : text);
        const todayIso = isoDay(parseDay(cfg.today) ?? todayMs);
        const allItems = Array.isArray(cfg.items) ? cfg.items.filter(Boolean) : [];
        // Widget-level Discreet masks 100% of items; otherwise only items flagged sensitive: true are masked.
        const isItemMasked = item => discreet || item?.sensitive === true;
        const itemTitle = item => {
          const raw = String(item?.title || "Untitled");
          return isItemMasked(item) ? maskNumericText(raw, mask) : raw;
        };
        const activeFilter = String(cfg.filter || "all");
        const query = String(cfg.query || "").trim().toLowerCase();

        // Count conflicts per day BEFORE filtering so conflict filter knows which days collide.
        const rawByDay = new Map();
        for (const item of allItems) {
          if (item.held || !item.date || parseDay(item.date) === null) continue;
          const arr = rawByDay.get(item.date) || [];
          arr.push(item);
          rawByDay.set(item.date, arr);
        }
        const conflictDays = new Set();
        for (const [d, arr] of rawByDay) if (arr.length > 1 || arr.some(i => i.kind === "conflict")) conflictDays.add(d);

        const matchesItem = item => {
          const isConflict = item.kind === "conflict" || (item.date && conflictDays.has(item.date));
          if (activeFilter === "conflict" && !isConflict) return false;
          if (activeFilter !== "all" && activeFilter !== "conflict" && item.kind !== activeFilter) return false;
          if (query) {
            const safeMeta = isItemMasked(item) ? maskNumericText(item.meta || "", mask) : String(item.meta || "");
            const hay = (itemTitle(item) + " " + safeMeta + " " + String(item.kind || "") + " " + String(item.date || "")).toLowerCase();
            if (!hay.includes(query)) return false;
          }
          return true;
        };

        const filtered = allItems.filter(matchesItem);
        const byDay = new Map();
        const undated = [];
        for (const item of filtered) {
          if (item.held || !item.date || parseDay(item.date) === null) { undated.push(item); continue; }
          const arr = byDay.get(item.date) || [];
          arr.push(item);
          byDay.set(item.date, arr);
        }

        // Compute visible days for Month or Week grid.
        const cursor = new Date(cursorMs);
        let gridDays = [];
        let headingText = "";
        const activeMonth = cursor.getUTCMonth();
        const activeYear = cursor.getUTCFullYear();
        if (view === "week") {
          const startMs = addUtcDays(cursorMs, -cursor.getUTCDay());
          for (let i = 0; i < 7; i++) {
            const ms = addUtcDays(startMs, i);
            gridDays.push({ ms, iso: isoDay(ms), outside: false });
          }
          headingText = fmtShortDay(gridDays[0].iso) + " – " + fmtShortDay(gridDays[6].iso) + ", " + activeYear;
        } else {
          const firstMs = Date.UTC(activeYear, activeMonth, 1);
          const startMs = addUtcDays(firstMs, -new Date(firstMs).getUTCDay());
          for (let i = 0; i < 42; i++) {
            const ms = addUtcDays(startMs, i);
            const d = new Date(ms);
            gridDays.push({ ms, iso: isoDay(ms), outside: d.getUTCMonth() !== activeMonth });
          }
          headingText = MONTHS_LONG[activeMonth] + " " + activeYear;
        }

        // Ensure focusDayIso sits inside visible grid.
        if (!gridDays.some(d => d.iso === focusDayIso)) {
          focusDayIso = (gridDays.find(d => d.iso === todayIso) || gridDays.find(d => !d.outside) || gridDays[0]).iso;
        }

        let slotTotal = 0, slotOpen = 0;
        for (const cell of gridDays) {
          if (cell.outside) continue;
          if (isCadenceDay(cell.iso, cell.ms)) {
            slotTotal++;
            if (!(rawByDay.get(cell.iso)?.length)) slotOpen++;
          }
        }

        wrap.setAttribute("aria-label", showText(String(cfg.label ?? "")));
        wrap.dataset.view = view;
        wrap.dataset.discreet = String(discreet);

        // Top toolbar.
        const bar = dom("div", { class: "evo-pubcal__bar" });
        const navGroup = dom("div", { class: "evo-pubcal__nav-group" });
        const prevBtn = dom("button", { type: "button", class: "evo-key evo-key--sm", "data-pubcal-nav": "prev", "aria-label": view === "week" ? "Previous week" : "Previous month", text: "‹ Prev" });
        const todayBtn = dom("button", { type: "button", class: "evo-key evo-key--sm", "data-pubcal-nav": "today", text: "Today" });
        const nextBtn = dom("button", { type: "button", class: "evo-key evo-key--sm", "data-pubcal-nav": "next", "aria-label": view === "week" ? "Next week" : "Next month", text: "Next ›" });
        prevBtn.addEventListener("click", () => stepPeriod(-1, false, '[data-pubcal-nav="prev"]'));
        todayBtn.addEventListener("click", () => { cursorMs = parseDay(todayIso); focusDayIso = todayIso; render(todayIso); });
        nextBtn.addEventListener("click", () => stepPeriod(1, false, '[data-pubcal-nav="next"]'));

        const titleEl = dom("h3", { class: "evo-pubcal__title", text: headingText });
        const tzEl = cfg.timezoneLabel ? dom("span", { class: "evo-pubcal__tz", text: showText(String(cfg.timezoneLabel)) }) : null;
        const summaryEl = dom("span", { class: "evo-pubcal__summary", text: slotOpen + " of " + slotTotal + " cadence slots open" });
        appendChildren(navGroup, prevBtn, todayBtn, nextBtn, titleEl, tzEl);

        const viewToggle = dom("div", { class: "evo-presets", role: "group", "aria-label": "Calendar view" });
        for (const [v, text] of [["month", "Month"], ["week", "Week"]]) {
          const btn = dom("button", { type: "button", class: "evo-preset", "data-evo-controlled": "", "aria-pressed": String(view === v), "data-pubcal-view": v, text });
          btn.addEventListener("click", () => { cfg.view = v; render(null, '[data-pubcal-view="' + v + '"]'); });
          viewToggle.append(btn);
        }
        bar.append(navGroup, summaryEl, viewToggle);

        // Filter row.
        const filterRow = dom("div", { class: "evo-pubcal__filters" });
        const filterPresets = dom("div", { class: "evo-presets", role: "group", "aria-label": "Filter schedule items" });
        for (const [val, text] of FILTERS) {
          const btn = dom("button", { type: "button", class: "evo-preset", "data-evo-controlled": "", "aria-pressed": String(activeFilter === val), "data-pubcal-filter": val, text });
          btn.addEventListener("click", () => { cfg.filter = val; render(null, '[data-pubcal-filter="' + val + '"]'); });
          filterPresets.append(btn);
        }
        const searchInput = dom("input", {
          type: "search", class: "evo-input evo-pubcal__search", "aria-label": "Filter schedule by title",
          placeholder: "Filter schedule…", value: cfg.query || ""
        });
        searchInput.addEventListener("input", () => {
          cfg.query = searchInput.value;
          const caret = searchInput.selectionStart;
          render();
          const fresh = wrap.querySelector(".evo-pubcal__search");
          if (fresh) { fresh.focus(); try { fresh.setSelectionRange(caret, caret); } catch { /* Ignore */ } }
        });
        filterRow.append(filterPresets, searchInput);

        // Empty filter state when filters are active and match 0 items.
        const hasFilter = activeFilter !== "all" || Boolean(query);
        let emptyEl = null;
        if (hasFilter && filtered.length === 0) {
          const clearBtn = dom("button", { type: "button", class: "evo-key evo-key--sm", text: "Clear filters" });
          clearBtn.addEventListener("click", () => {
            cfg.filter = "all"; cfg.query = ""; render();
            wrap.querySelector('[data-pubcal-filter="all"]')?.focus?.();
          });
          emptyEl = dom("div", { class: "evo-empty", role: "status" },
            "No schedule items match the active filter" + (query ? " “" + cfg.query + "”" : "") + ".",
            dom("div", { class: "evo-empty__cta" }, clearBtn)
          );
        }

        // Weekday headers + calendar grid.
        const gridWrap = dom("div", { class: "evo-pubcal__grid-wrap" });
        const cadenceSet = new Set(Array.isArray(cfg.cadenceDays) ? cfg.cadenceDays : [2, 4]);
        const weekHead = dom("div", { class: "evo-pubcal__week-head", role: "row" },
          ...DAYS_SHORT.map((short, idx) => dom("span", {
            class: "evo-pubcal__dow", role: "columnheader", "aria-label": DAYS_LONG[idx],
            dataset: { cadence: String(!Array.isArray(cfg.slots) && cadenceSet.has(idx)) }, text: short
          }))
        );
        const grid = dom("div", { class: "evo-pubcal__grid", role: "grid", "aria-label": headingText });

        const makeItemChip = item => {
          const kind = KIND_LABELS[item.kind] ? item.kind : "planned";
          const chipLabel = itemTitle(item);
          const masked = isItemMasked(item);
          const metricText = item.count != null ? (masked ? mask : fmtNum(toNum(item.count))) : "";
          const btn = dom("button", {
            type: "button", class: "evo-pubcal__item",
            dataset: { kind, itemId: String(item.id || chipLabel) },
            "aria-label": chipLabel + " · " + KIND_LABELS[kind] + (item.date ? " on " + item.date : " (undated)") + (metricText ? " · " + metricText : "")
          },
            dom("span", { class: "evo-pubcal__item-label", text: chipLabel }),
            dom("span", { class: "evo-pubcal__item-tag", text: metricText || (kind === "saved-plan" ? "Plan" : kind === "due" ? "Due" : kind === "published" ? "Live" : kind === "conflict" ? "Clash" : "Slot") })
          );
          btn.addEventListener("click", ev => {
            ev.stopPropagation();
            const rawDetail = { type: "item", item: sanitizeDiscreetData(item, false, mask), date: item.date || null, masked };
            const detail = masked ? sanitizeDiscreetData(rawDetail, true, mask) : rawDetail;
            dispatch(host, "evo:calendar-select", detail);
            try { cfg.onSelect?.(detail); } catch { /* Host callback isolated. */ }
          });
          return btn;
        };

        for (const cell of gridDays) {
          const rawDayItems = rawByDay.get(cell.iso) || [];
          const dayItems = byDay.get(cell.iso) || [];
          const isSlot = isCadenceDay(cell.iso, cell.ms);
          const isConflict = dayItems.length > 1 || dayItems.some(i => i.kind === "conflict");
          const d = new Date(cell.ms);
          const dayCell = dom("div", {
            class: "evo-pubcal__day", role: "gridcell",
            tabindex: cell.iso === focusDayIso ? "0" : "-1",
            "aria-selected": String(selectedDayIso === cell.iso),
            "aria-label": DAYS_LONG[d.getUTCDay()] + ", " + MONTHS_LONG[d.getUTCMonth()] + " " + d.getUTCDate() + ", " + d.getUTCFullYear()
              + (isSlot ? ", cadence slot" : "")
              + (isConflict ? ", " + dayItems.length + " items conflict" : dayItems.length ? ", " + dayItems.length + (dayItems.length === 1 ? " item" : " items") : isSlot ? ", open slot" : ""),
            dataset: {
              date: cell.iso, outside: String(cell.outside), today: String(cell.iso === todayIso),
              cadence: String(isSlot), conflict: String(isConflict)
            }
          });
          const dayHead = dom("div", { class: "evo-pubcal__day-head" },
            dom("span", { class: "evo-pubcal__day-num", text: view === "week" ? (DAYS_SHORT[d.getUTCDay()] + " " + d.getUTCDate()) : String(d.getUTCDate()) }),
            isConflict ? dom("span", { class: "evo-pubcal__conflict", text: dayItems.length + " · conflict" }) : null
          );
          dayCell.append(dayHead);

          if (dayItems.length) {
            const listBox = dom("div", { class: "evo-pubcal__items" }, ...dayItems.map(makeItemChip));
            dayCell.append(listBox);
          } else if (isSlot && !cell.outside && !hasFilter) {
            dayCell.append(dom("span", { class: "evo-pubcal__open", text: "Open slot" }));
          }

          const selectDay = () => {
            selectedDayIso = cell.iso;
            focusDayIso = cell.iso;
            for (const el of grid.querySelectorAll(".evo-pubcal__day")) {
              const on = el.dataset.date === cell.iso;
              el.setAttribute("aria-selected", String(on));
              el.tabIndex = on ? 0 : -1;
            }
            // A day holding any masked item (even when hidden by an active filter/query) stays masked as a whole.
            const dayMasked = discreet || rawDayItems.some(isItemMasked);
            const counts = dayItems.map(i => toNum(i.count)).filter(isNum);
            const count = dayMasked || !counts.length ? null : counts.reduce((sum, n) => sum + n, 0);
            const rawDetail = {
              type: "day", date: cell.iso, isSlot, conflict: isConflict, itemCount: dayItems.length,
              count, displayCount: dayMasked ? mask : (count === null ? "—" : fmtNum(count)),
              items: dayItems.map(i => sanitizeDiscreetData(i, false, mask)), masked: dayMasked
            };
            const detail = dayMasked ? sanitizeDiscreetData(rawDetail, true, mask) : rawDetail;
            if (dayMasked) detail.itemCount = dayItems.length;
            dispatch(host, "evo:calendar-select", detail);
            try { cfg.onSelect?.(detail); } catch { /* Host callback isolated. */ }
          };
          dayCell.addEventListener("click", selectDay);
          dayCell.addEventListener("keydown", ev => {
            if (ev.target !== dayCell) return;
            if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); selectDay(); return; }
            const moves = {
              ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7,
              Home: -d.getUTCDay(), End: 6 - d.getUTCDay()
            };
            if (Object.hasOwn(moves, ev.key)) {
              ev.preventDefault();
              const nextMs = addUtcDays(cell.ms, moves[ev.key]);
              cursorMs = nextMs;
              focusDayIso = isoDay(nextMs);
              render(focusDayIso, null, true);
              return;
            }
            if (ev.key === "PageUp" || ev.key === "PageDown") {
              ev.preventDefault();
              stepPeriod(ev.key === "PageDown" ? 1 : -1, true);
            }
          });
          grid.append(dayCell);
        }
        gridWrap.append(weekHead, grid);

        // Undated & held dock.
        let dockEl = null;
        if (undated.length) {
          dockEl = dom("section", { class: "evo-pubcal__dock", "aria-label": "Undated and held items" },
            dom("div", { class: "evo-pubcal__dock-head" },
              dom("span", { text: "Undated & held" }),
              dom("span", { class: "evo-pubcal__summary", text: undated.length + (undated.length === 1 ? " item" : " items") })
            ),
            dom("div", { class: "evo-pubcal__dock-list" }, ...undated.map(makeItemChip))
          );
        }

        setChildren(wrap, bar, filterRow, emptyEl, gridWrap, dockEl);
        if (host.firstElementChild !== wrap || host.childNodes.length !== 1) host.replaceChildren(wrap);
        if (restoreFocusIso) {
          const cell = wrap.querySelector('.evo-pubcal__day[data-date="' + restoreFocusIso + '"]');
          if (cell) {
            // Keyboard day moves bring the focused cell into view; toolbar-driven refocus never jumps the page.
            cell.focus({ preventScroll: true });
            if (scrollFocus) cell.scrollIntoView({ block: "nearest", inline: "nearest" });
          }
        } else if (restoreFocusSelector) {
          wrap.querySelector(restoreFocusSelector)?.focus?.({ preventScroll: true });
        }
      }

      function stepPeriod(delta, focusCell = false, restoreFocusSelector = null) {
        const d = new Date(cursorMs);
        if (cfg.view === "week") {
          cursorMs = addUtcDays(cursorMs, delta * 7);
        } else {
          const target = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + delta, 1));
          const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
          cursorMs = Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), Math.min(d.getUTCDate(), lastDay));
        }
        focusDayIso = isoDay(cursorMs);
        render(focusCell ? focusDayIso : null, focusCell ? null : restoreFocusSelector, focusCell);
      }

      const ctrl = {
        element: wrap,
        update(next = {}) {
          cfg = mergeUpdate(DEFAULTS, cfg, next);
          if (Number.isInteger(next?.year) && Number.isInteger(next?.month)) {
            cursorMs = Date.UTC(next.year, next.month - 1, 1);
            focusDayIso = isoDay(cursorMs);
          }
          render();
        },
        setDiscreet(on) { cfg.discreet = Boolean(on); render(); },
        setView(v) { cfg.view = v === "week" ? "week" : "month"; render(); },
        setMonth(year, month) { cursorMs = Date.UTC(year, month - 1, 1); focusDayIso = isoDay(cursorMs); render(); },
        setFilter(filter, query) { cfg.filter = filter || "all"; if (query !== undefined) cfg.query = query; render(); },
        clearFilters() { cfg.filter = "all"; cfg.query = ""; render(); },
        destroy() {
          if (destroyed) return;
          destroyed = true;
          if (instances.get(host) === ctrl) {
            instances.delete(host);
            host.replaceChildren();
          }
        }
      };
      setInstance(host, ctrl);
      render();
      return ctrl;
    }

    /* ========== 4. ConfirmCard: Evo.confirmCard(host, options) ========== */
    function confirmCard(host, options = {}) {
      if (!host || typeof host.replaceChildren !== "function") return null;
      clearInstance(host);
      const DEFAULTS = {
        title: "Confirm plan", summary: "", scope: "", slot: "", expiry: "", quiets: [],
        note: "", state: "pending", confirmLabel: "Confirm", cancelLabel: "Not now", undoLabel: "Undo",
        committedLabel: "", undoneLabel: "", dismissedLabel: "Not saved · nothing changed.",
        discreet: false, maskText: "•••",
        payload: null, onConfirm: null, onCancel: null, onUndo: null
      };
      let cfg = mergeInit(DEFAULTS, options);
      const VALID_STATES = new Set(["pending", "committed", "undone", "dismissed"]);
      let currentState = VALID_STATES.has(cfg.state) ? cfg.state : "pending";
      let destroyed = false;
      const cid = uid("evo-confirm");
      const card = dom("section", { class: "evo-confirm", role: "group", "aria-labelledby": cid + "-title" });

      const payloadOf = () => {
        const mask = normalizeMaskText(cfg.maskText);
        const base = {
          scope: cfg.scope || "", slot: cfg.slot || "", expiry: cfg.expiry || "",
          quiets: Array.isArray(cfg.quiets) ? [...cfg.quiets] : (cfg.quiets ? [String(cfg.quiets)] : []),
          ...(cfg.payload && typeof cfg.payload === "object" ? cfg.payload : {})
        };
        return cfg.discreet ? sanitizeDiscreetData(base, true, mask) : base;
      };

      function transition(nextState, action, focusTarget) {
        if (destroyed) return currentState;
        currentState = nextState;
        render();
        const detail = { state: currentState, action, payload: payloadOf() };
        dispatch(host, "evo:confirm", detail);
        try {
          if (action === "confirm") cfg.onConfirm?.(detail.payload, detail);
          else if (action === "cancel") cfg.onCancel?.(detail.payload, detail);
          else if (action === "undo") cfg.onUndo?.(detail.payload, detail);
        } catch { /* Host callback isolated. */ }
        if (focusTarget === "undo") card.querySelector("[data-confirm-undo]")?.focus?.({ preventScroll: true });
        else if (focusTarget === "title") card.querySelector(".evo-confirm__title")?.focus?.({ preventScroll: true });
        return currentState;
      }

      function render() {
        if (destroyed) return;
        const mask = normalizeMaskText(cfg.maskText);
        const quiets = Array.isArray(cfg.quiets) ? cfg.quiets.filter(Boolean) : (cfg.quiets ? [String(cfg.quiets)] : []);
        // Discreet masks numbers in every host-supplied line, matching the sanitized confirm/undo payloads.
        const shown = text => (cfg.discreet ? maskNumericText(text, mask) : text);
        card.dataset.state = currentState;
        card.dataset.discreet = String(Boolean(cfg.discreet));

        const kickerText = currentState === "committed" ? "Plan saved"
          : currentState === "undone" ? "Plan undone"
          : currentState === "dismissed" ? "Not saved" : "Confirm plan";
        const badgeText = currentState === "committed" ? "Committed"
          : currentState === "undone" ? "Undone"
          : currentState === "dismissed" ? "Dismissed" : "Pending";

        const head = dom("header", { class: "evo-confirm__head" },
          dom("i", { class: "evo-led" + (currentState === "committed" ? " evo-led--positive" : ""), "aria-hidden": "true" }),
          dom("span", { class: "evo-confirm__kicker", text: kickerText }),
          dom("span", { class: "evo-confirm__badge", text: badgeText })
        );
        const titleEl = dom("h3", { class: "evo-confirm__title", id: cid + "-title", tabindex: "-1", text: shown(cfg.title) });
        const summaryEl = cfg.summary ? dom("p", { class: "evo-confirm__summary", text: shown(cfg.summary) }) : null;

        const metaRows = [
          ["Scope", cfg.scope],
          ["Slot", cfg.slot],
          ["Expiry", cfg.expiry],
          ["Quiets", quiets.length ? quiets.join(", ") : ""]
        ].filter(([, v]) => Boolean(v));
        const metaEl = metaRows.length ? dom("dl", { class: "evo-confirm__meta" },
          ...metaRows.map(([k, v]) => dom("div", {}, dom("dt", { text: k }), dom("dd", { text: shown(String(v)) })))
        ) : null;
        const noteEl = cfg.note ? dom("p", { class: "evo-confirm__note", text: shown(cfg.note) }) : null;

        const acts = dom("div", { class: "evo-confirm__acts" });
        if (currentState === "pending") {
          const okBtn = dom("button", { type: "button", class: "evo-key evo-key--primary evo-key--sm", "data-confirm-ok": "", text: shown(cfg.confirmLabel || "Confirm") });
          const noBtn = dom("button", { type: "button", class: "evo-key evo-key--sm", "data-confirm-cancel": "", text: shown(cfg.cancelLabel || "Not now") });
          okBtn.addEventListener("click", () => transition("committed", "confirm", "undo"));
          noBtn.addEventListener("click", () => transition("dismissed", "cancel", "title"));
          acts.append(okBtn, noBtn);
        } else if (currentState === "committed") {
          const msg = cfg.committedLabel ? shown(cfg.committedLabel) : (quiets.length ? "Confirmed · " + quiets.length + (quiets.length === 1 ? " alert quieted" : " alerts quieted") : "Confirmed");
          const status = dom("span", { class: "evo-confirm__status", role: "status" },
            dom("span", { class: "evo-confirm__status-ok", "aria-hidden": "true", text: "✓" }),
            dom("span", { text: msg })
          );
          const undoBtn = dom("button", { type: "button", class: "evo-key evo-key--sm", "data-confirm-undo": "", text: shown(cfg.undoLabel || "Undo") });
          undoBtn.addEventListener("click", () => transition("undone", "undo", "title"));
          acts.append(status, undoBtn);
        } else if (currentState === "undone") {
          const msg = cfg.undoneLabel ? shown(cfg.undoneLabel) : (quiets.length ? "Undone · restored " + quiets.length + (quiets.length === 1 ? " alert" : " alerts") : "Undone · restored prior state");
          acts.append(dom("span", { class: "evo-confirm__status", role: "status", text: msg }));
        } else {
          acts.append(dom("span", { class: "evo-confirm__status", role: "status", text: shown(cfg.dismissedLabel || "Not saved · nothing changed.") }));
        }

        setChildren(card, head, titleEl, summaryEl, metaEl, noteEl, acts);
        if (host.firstElementChild !== card || host.childNodes.length !== 1) host.replaceChildren(card);
      }

      const ctrl = {
        element: card,
        state: () => currentState,
        confirm: () => transition("committed", "confirm", "undo"),
        cancel: () => transition("dismissed", "cancel", "title"),
        undo: () => currentState === "committed" ? transition("undone", "undo", "title") : currentState,
        reset() { currentState = "pending"; render(); },
        setDiscreet(on) { cfg.discreet = Boolean(on); render(); },
        update(next = {}) {
          cfg = mergeUpdate(DEFAULTS, cfg, next);
          if (next?.state && VALID_STATES.has(next.state)) currentState = next.state;
          render();
        },
        destroy() {
          if (destroyed) return;
          destroyed = true;
          if (instances.get(host) === ctrl) {
            instances.delete(host);
            host.replaceChildren();
          }
        }
      };
      setInstance(host, ctrl);
      render();
      return ctrl;
    }

    /* ========== 5. SparklineCell: Evo.sparklineCell(host, options) ========== */
    function sparklineCell(host, options = {}) {
      if (!host || typeof host.replaceChildren !== "function") return null;
      clearInstance(host);
      const DEFAULTS = {
        values: [], mode: "line", tone: "accent", width: 72, height: 22,
        label: "Trend", unit: "", showValue: false, highlightLast: true,
        discreet: false, maskText: "•••"
      };
      let cfg = mergeInit(DEFAULTS, options);
      let destroyed = false;
      const wrap = dom("span", { class: "evo-spark" });

      function render() {
        if (destroyed) return;
        const vals = (Array.isArray(cfg.values) ? cfg.values : []).map(toNum);
        const mode = cfg.mode === "bars" ? "bars" : "line";
        const tone = VALID_TONES.has(cfg.tone) ? cfg.tone : "accent";
        const discreet = Boolean(cfg.discreet);
        const mask = normalizeMaskText(cfg.maskText);
        const W = Math.max(36, Number(cfg.width) || 72);
        const H = Math.max(14, Number(cfg.height) || 22);
        const nums = vals.filter(isNum);
        const gaps = vals.filter(v => v === null).length;
        const minVal = nums.length ? Math.min(...nums) : 0;
        const maxVal = nums.length ? Math.max(...nums) : 1;
        const lastNum = [...vals].reverse().find(isNum);
        const unit = cfg.unit ? " " + cfg.unit : "";
        const sparkLabel = discreet ? maskNumericText(String(cfg.label ?? ""), mask) : String(cfg.label ?? "");

        const ariaSummary = discreet
          ? (sparkLabel + ": totals hidden in Discreet mode")
          : nums.length
            ? (sparkLabel + ": " + fmtNum(minVal) + " to " + fmtNum(maxVal) + unit + ", latest " + fmtNum(lastNum) + unit + (gaps ? ", " + gaps + (gaps === 1 ? " gap" : " gaps") : ""))
            : (sparkLabel + ": not recorded");

        wrap.dataset.tone = tone;
        wrap.dataset.mode = mode;
        wrap.dataset.discreet = String(discreet);
        wrap.setAttribute("role", "img");
        wrap.setAttribute("aria-label", ariaSummary);

        const svg = svgEl("svg", {
          class: "evo-spark__svg", width: W, height: H, viewBox: "0 0 " + W + " " + H, "aria-hidden": "true"
        });
        const padX = 2, padY = 3, innerW = W - padX * 2, innerH = H - padY * 2;
        const n = vals.length;

        if (n > 0) {
          if (mode === "bars") {
            const gapPx = 2;
            const bw = Math.max(2, (innerW - gapPx * Math.max(0, n - 1)) / n);
            const scaleMax = Math.max(maxVal, 1);
            let lastIdx = -1;
            vals.forEach((v, i) => { if (isNum(v)) lastIdx = i; });
            vals.forEach((v, i) => {
              const x = padX + i * (bw + gapPx);
              if (!isNum(v)) {
                svgEl("line", { x1: x.toFixed(1), x2: (x + bw).toFixed(1), y1: (H - padY).toFixed(1), y2: (H - padY).toFixed(1), class: "evo-spark__gap" }, svg);
                return;
              }
              const bh = v === 0 ? 1.5 : Math.max(2.5, innerH * (v / scaleMax));
              svgEl("rect", {
                x: x.toFixed(1), y: (H - padY - bh).toFixed(1), width: bw.toFixed(1), height: bh.toFixed(1),
                class: "evo-spark__bar" + (cfg.highlightLast && i === lastIdx ? " is-last" : "")
              }, svg);
            });
          } else {
            const denom = maxVal > minVal ? (maxVal - minVal) : (maxVal || 1);
            const xAt = i => padX + (n === 1 ? innerW / 2 : innerW * i / (n - 1));
            const yAt = v => maxVal === minVal ? (v === 0 ? H - padY : padY + innerH / 2) : (H - padY - innerH * (v - minVal) / denom);
            let seg = "", lastPt = null;
            vals.forEach((v, i) => {
              const x = xAt(i);
              if (!isNum(v)) {
                if (seg) { svgEl("path", { d: seg, class: "evo-spark__line" }, svg); seg = ""; }
                svgEl("line", { x1: Math.max(padX, x - 2.5).toFixed(1), x2: Math.min(W - padX, x + 2.5).toFixed(1), y1: (H - padY).toFixed(1), y2: (H - padY).toFixed(1), class: "evo-spark__gap" }, svg);
                return;
              }
              const y = yAt(v);
              seg += (seg ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
              lastPt = { x, y };
            });
            if (seg) svgEl("path", { d: seg, class: "evo-spark__line" }, svg);
            if (cfg.highlightLast && lastPt) {
              svgEl("circle", { cx: lastPt.x.toFixed(1), cy: lastPt.y.toFixed(1), r: "2.3", class: "evo-spark__dot" }, svg);
            }
          }
        }

        const kids = [svg];
        if (cfg.showValue) {
          const text = discreet ? mask : (isNum(lastNum) ? fmtNum(lastNum) + unit : "—");
          kids.push(dom("span", { class: "evo-spark__value", text }));
        }
        setChildren(wrap, ...kids);
        if (host.firstElementChild !== wrap || host.childNodes.length !== 1) host.replaceChildren(wrap);
      }

      const ctrl = {
        element: wrap,
        update(next = {}) { cfg = mergeUpdate(DEFAULTS, cfg, next); render(); },
        setDiscreet(on) { cfg.discreet = Boolean(on); render(); },
        destroy() {
          if (destroyed) return;
          destroyed = true;
          if (instances.get(host) === ctrl) {
            instances.delete(host);
            host.replaceChildren();
          }
        }
      };
      setInstance(host, ctrl);
      render();
      return ctrl;
    }

    /* Declarative hydration called by Evo.init(scope). */
    function initAnalytics(scope) {
      if (typeof scope?.querySelectorAll !== "function") return;
      const pick = sel => {
        const list = [...scope.querySelectorAll(sel)];
        if (scope.matches?.(sel)) list.unshift(scope);
        return list;
      };
      for (const node of pick("[data-evo-trend]")) {
        if (instances.has(node)) continue;
        const data = safeJson(node.getAttribute("data-evo-trend"));
        if (data) annotatedTrend(node, data);
      }
      for (const node of pick("[data-evo-funnel]")) {
        if (instances.has(node)) continue;
        const data = safeJson(node.getAttribute("data-evo-funnel"));
        if (data) stageFunnel(node, data);
      }
      for (const node of pick("[data-evo-pubcal]")) {
        if (instances.has(node)) continue;
        const data = safeJson(node.getAttribute("data-evo-pubcal"));
        if (data) publishingCalendar(node, data);
      }
      for (const node of pick("[data-evo-confirm]")) {
        if (instances.has(node)) continue;
        const data = safeJson(node.getAttribute("data-evo-confirm"));
        if (data) confirmCard(node, data);
      }
      for (const node of pick("[data-evo-spark]")) {
        if (instances.has(node)) continue;
        const raw = node.getAttribute("data-evo-spark");
        const parsed = safeJson(raw);
        if (parsed && !Array.isArray(parsed)) {
          sparklineCell(node, parsed);
        } else {
          const vals = Array.isArray(parsed) ? parsed : String(raw || "").split(",").map(s => {
            const t = s.trim();
            return (!t || t === "null" || t === "-" || t === "—") ? null : Number(t);
          });
          sparklineCell(node, {
            values: vals,
            mode: node.getAttribute("data-mode") || "line",
            tone: node.getAttribute("data-tone") || "accent",
            label: node.getAttribute("data-label") || "Trend",
            unit: node.getAttribute("data-unit") || "",
            showValue: node.hasAttribute("data-show-value"),
            discreet: node.getAttribute("data-discreet") === "true"
          });
        }
      }
    }

    return { annotatedTrend, stageFunnel, publishingCalendar, confirmCard, sparklineCell, initAnalytics, sanitizeDiscreetData, maskNumericText, normalizeMaskText };
  })();
  function annotatedTrend(host, options) { return analyticsKit.annotatedTrend(host, options); }
  function stageFunnel(host, options) { return analyticsKit.stageFunnel(host, options); }
  function publishingCalendar(host, options) { return analyticsKit.publishingCalendar(host, options); }
  function confirmCard(host, options) { return analyticsKit.confirmCard(host, options); }
  function sparklineCell(host, options) { return analyticsKit.sparklineCell(host, options); }
  function initAnalytics(scope) { return analyticsKit.initAnalytics(scope); }

  /* ---------- v1.18.0 Compute & Operations Components ----------
     Zero-dependency vanilla runtimes for AttemptLadder, CreditPoolMeter, FreshnessStamp, AppCodeRecipe and MaskedValue
     plus the shared single-projection Discreet engine (reusing v1.17.0 analyticsKit masking helpers).
     All user-supplied text is assigned via textContent / safe attributes (zero raw innerHTML with untrusted values). */
  const opsKit = (function () {
    const instances = new WeakMap();
    const copyTimers = new WeakMap();
    let seq = 0;
    let lastLiveCopyMsg = "";

    const uid = prefix => prefix + "-" + (++seq).toString(36);
    const isNum = value => typeof value === "number" && Number.isFinite(value);
    const toNum = value => (value === null || value === undefined || value === "" || typeof value === "boolean") ? null : (Number.isFinite(Number(value)) ? Number(value) : null);
    const normalizeMaskText = analyticsKit.normalizeMaskText;
    const maskNumericText = analyticsKit.maskNumericText;
    const sanitizeDiscreetData = analyticsKit.sanitizeDiscreetData;
    const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const VALID_TONES = new Set(["accent", "positive", "caution", "negative", "muted"]);

    const pad2 = v => String(v).padStart(2, "0");
    const fmtNum = (value, dp) => {
      if (!isNum(value)) return "—";
      if (Number.isInteger(dp) && dp >= 0) {
        return value.toLocaleString("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp });
      }
      if (Math.abs(value) >= 1000) return value.toLocaleString("en-US", { maximumFractionDigits: 2 });
      return Number.isInteger(value) ? String(value) : Number(value.toFixed(4)).toLocaleString("en-US", { maximumFractionDigits: 4 });
    };
    const dom = (tag, attrs = {}, ...kids) => {
      const node = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) {
        if (v === undefined || v === null || v === false) continue;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = String(v);
        else if (k === "dataset" && typeof v === "object") {
          for (const [dk, dv] of Object.entries(v)) if (dv !== undefined && dv !== null) node.dataset[dk] = String(dv);
        } else if (v === true) node.setAttribute(k, "");
        else node.setAttribute(k, String(v));
      }
      for (const kid of kids.flat()) {
        if (kid === null || kid === undefined || kid === false) continue;
        node.append(typeof kid === "string" ? document.createTextNode(kid) : kid);
      }
      return node;
    };
    const safeJson = raw => {
      if (!raw || typeof raw !== "string") return null;
      try { const v = JSON.parse(raw); return v && typeof v === "object" ? v : null; } catch { return null; }
    };
    const safeHref = value => {
      if (typeof value !== "string") return null;
      const text = value.trim();
      if (!text || /[\u0000-\u001f\u007f\s\\]/.test(text)) return null;
      if (text.startsWith("#") || (text.startsWith("/") && !text.startsWith("//"))) return text;
      if (!/^https?:\/\//i.test(text)) return null;
      try {
        const url = new URL(text);
        return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
      } catch { return null; }
    };
    const mergeInit = (defaults, options) => {
      const out = { ...defaults };
      if (options && typeof options === "object") {
        for (const [k, v] of Object.entries(options)) if (v !== undefined) out[k] = v;
      }
      return out;
    };
    const mergeUpdate = (defaults, current, next) => {
      const out = { ...current };
      if (next && typeof next === "object") {
        for (const [k, v] of Object.entries(next)) {
          out[k] = v === undefined ? (Object.hasOwn(defaults, k) ? defaults[k] : undefined) : v;
        }
      }
      return out;
    };
    const dispatch = (node, type, detail) => {
      try { node.dispatchEvent(new CustomEvent(type, { bubbles: true, detail })); } catch { /* Host listener errors stay isolated. */ }
    };
    const clearInstance = host => { instances.get(host)?.destroy?.(); };
    const setInstance = (host, ctrl) => {
      const prev = instances.get(host);
      if (prev && prev !== ctrl) prev.destroy?.();
      instances.set(host, ctrl);
      return ctrl;
    };
    const srOnly = text => dom("span", { class: "evo-sr-only", text });
    const ledNode = tone => dom("i", { class: "evo-led" + (tone ? " evo-led--" + tone : ""), "aria-hidden": "true" });

    const parseTimeMs = value => {
      if (value === null || value === undefined || value === "") return NaN;
      if (value instanceof Date) return value.getTime();
      if (typeof value === "number") return Number.isFinite(value) ? value : NaN;
      const text = String(value).trim();
      if (!text) return NaN;
      if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return Date.parse(text + "T00:00:00Z");
      return Date.parse(text);
    };
    const formatUtcStamp = (ms, dateOnly = false) => {
      if (!Number.isFinite(ms)) return "unknown";
      const d = new Date(ms);
      if (dateOnly) return d.getUTCDate() + " " + MONTHS_SHORT[d.getUTCMonth()];
      return pad2(d.getUTCHours()) + ":" + pad2(d.getUTCMinutes()) + "Z";
    };
    const formatAge = seconds => {
      if (!Number.isFinite(seconds)) return "unknown";
      const s = Math.max(0, Math.round(seconds));
      if (s < 90) return s + " s";
      if (s < 5400) return Math.round(s / 60) + " min";
      if (s < 172800) {
        const h = Math.floor(s / 3600);
        const m = Math.round((s % 3600) / 60);
        return m ? h + " h " + pad2(m) + " min" : h + " h";
      }
      return Math.round(s / 86400) + " d";
    };

    const legacyCopy = text => {
      if (typeof document.execCommand !== "function" || !document.body) return false;
      const previousFocus = document.activeElement;
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.cssText = "position:fixed;inset-block-start:0;opacity:0;pointer-events:none";
      document.body.append(field);
      field.select();
      try {
        return Boolean(document.execCommand("copy"));
      } catch {
        return false;
      } finally {
        field.remove();
        previousFocus?.focus?.({ preventScroll: true });
      }
    };
    async function writeClipboard(textOrGetter) {
      const resolveText = () => (typeof textOrGetter === "function" ? String(textOrGetter() ?? "") : String(textOrGetter ?? ""));
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          await navigator.clipboard.writeText(resolveText());
          return true;
        }
      } catch { /* Fall through to legacyCopy fallback with live-evaluated text. */ }
      return legacyCopy(resolveText());
    }

    /* ========== 1. AttemptLadder: Evo.attemptLadder(host, options) ========== */
    const STATUS_NORMALIZE = {
      ok: "allocated", OK: "allocated", allocated: "allocated",
      failed_precondition: "failed-precondition", FAILED_PRECONDITION: "failed-precondition",
      "failed-precondition": "failed-precondition", rejected: "failed-precondition",
      error: "error", ERROR: "error", failed: "error",
      skipped: "skipped", SKIPPED: "skipped", pending: "pending"
    };
    const STATUS_DEFAULT_WORD = {
      allocated: "Allocated",
      "failed-precondition": "Rejected",
      error: "Error",
      skipped: "Skipped",
      pending: "Pending"
    };
    const STATUS_LED = {
      allocated: "positive",
      "failed-precondition": "caution",
      error: "negative",
      skipped: "off",
      pending: "off"
    };

    function attemptLadder(host, options = {}) {
      if (!host || typeof host.replaceChildren !== "function") return null;
      clearInstance(host);
      const DEFAULTS = {
        label: "Attempt ladder",
        requested: "",
        actual: "",
        cause: "",
        layout: "strip", // "strip" | "compact" | "detailed"
        steps: [],
        interactive: true,
        discreet: false,
        maskText: "•••",
        onSelectStep: null
      };
      let cfg = mergeInit(DEFAULTS, options);
      let destroyed = false;
      const wrap = dom("section", { class: "evo-ladder" });

      function normStatus(raw) {
        const key = String(raw ?? "pending").trim();
        return STATUS_NORMALIZE[key] || STATUS_NORMALIZE[key.toLowerCase()] || "pending";
      }

      function render() {
        if (destroyed) return;
        const layout = ["strip", "compact", "detailed"].includes(cfg.layout) ? cfg.layout : "strip";
        const discreet = Boolean(cfg.discreet);
        const mask = normalizeMaskText(cfg.maskText);
        const show = text => (discreet ? maskNumericText(String(text ?? ""), mask) : String(text ?? ""));
        const steps = Array.isArray(cfg.steps) ? cfg.steps.filter(Boolean) : [];
        const baseLabel = show(cfg.label || "Attempt ladder");
        const reqText = cfg.requested ? show(cfg.requested) : "";
        const actualText = cfg.actual ? show(cfg.actual) : "";

        wrap.dataset.layout = layout;
        wrap.dataset.discreet = String(discreet);
        wrap.setAttribute("aria-label", reqText ? baseLabel + ", requested " + reqText : baseLabel);

        const kids = [];
        if (layout !== "compact" && (cfg.title || reqText || actualText)) {
          const headKids = [];
          if (cfg.title) headKids.push(dom("h3", { class: "evo-ladder__title", text: show(cfg.title) }));
          const metaParts = [];
          if (reqText) metaParts.push("Requested " + reqText);
          if (actualText) metaParts.push("Actual " + actualText);
          if (metaParts.length) headKids.push(dom("span", { class: "evo-ladder__meta", text: metaParts.join(" → ") }));
          kids.push(dom("div", { class: "evo-ladder__head" }, ...headKids));
        }
        if (cfg.cause && layout !== "compact") {
          kids.push(dom("p", { class: "evo-ladder__cause", text: show(cfg.cause) }));
        }

        const list = dom("ol", { class: "evo-ladder__list", "aria-label": wrap.getAttribute("aria-label") });
        const triggers = [];

        steps.forEach((rawStep, index) => {
          const st = normStatus(rawStep.status);
          const name = show(rawStep.label || rawStep.accelerator || ("Step " + (index + 1)));
          const statusWord = show(rawStep.statusLabel || STATUS_DEFAULT_WORD[st] || st);
          const reason = rawStep.reason ? show(rawStep.reason) : "";
          const trendId = rawStep.trendId || rawStep.id || name;
          const trendLabel = rawStep.trendLabel ? show(rawStep.trendLabel) : (name + " Class Trend");
          const href = safeHref(rawStep.href);
          const canTrigger = cfg.interactive !== false && rawStep.interactive !== false
            && (typeof cfg.onSelectStep === "function" || Boolean(href) || Boolean(rawStep.trendId) || Boolean(rawStep.trendLabel) || cfg.interactive === true);

          const fireSelect = () => {
            const payload = sanitizeDiscreetData({
              index,
              id: String(rawStep.id || rawStep.accelerator || name),
              label: rawStep.label || rawStep.accelerator || "",
              trendId: String(trendId),
              status: st,
              statusLabel: rawStep.statusLabel || STATUS_DEFAULT_WORD[st],
              reason: rawStep.reason || "",
              step: rawStep,
              masked: discreet
            }, discreet, mask);
            payload.index = index;
            payload.masked = discreet;
            dispatch(host, "evo:ladder-select", payload);
            if (typeof cfg.onSelectStep === "function") {
              try { cfg.onSelectStep(payload); } catch (err) { console.error(err); }
            }
          };

          const li = dom("li", { class: "evo-ladder__step", dataset: { status: st, stepIndex: index, stepId: String(rawStep.id || trendId) } });

          if (layout === "detailed") {
            li.append(dom("span", { class: "evo-ladder__index", text: String(index + 1), "aria-hidden": "true" }));
            const main = dom("div", { class: "evo-ladder__main" },
              dom("span", { class: "evo-ladder__name", text: name }),
              dom("span", { class: "evo-ladder__state" }, ledNode(STATUS_LED[st]), " ", statusWord)
            );
            li.append(main);
            if (canTrigger) {
              const btn = href
                ? dom("a", { class: "evo-ladder__trend", href, text: trendLabel, dataset: { ladderTrigger: String(index), trendId: String(trendId) } })
                : dom("button", { type: "button", class: "evo-ladder__trend", text: trendLabel, dataset: { ladderTrigger: String(index), trendId: String(trendId) } });
              btn.addEventListener("click", fireSelect);
              triggers.push(btn);
              li.append(btn);
            }
            if (reason) li.append(dom("p", { class: "evo-ladder__reason", text: reason }));
          } else {
            const cardKids = [
              ledNode(STATUS_LED[st]),
              dom("span", { class: "evo-ladder__name", text: name }),
              layout === "compact"
                ? srOnly(" " + statusWord)
                : dom("span", { class: "evo-ladder__state", text: statusWord })
            ];
            if (canTrigger) {
              const cardNode = href
                ? dom("a", {
                  class: "evo-ladder__card evo-ladder__card--btn", href,
                  title: trendLabel + (reason ? " — " + reason : ""),
                  "aria-label": name + ", " + statusWord + ". Open " + trendLabel,
                  dataset: { ladderTrigger: String(index), trendId: String(trendId) }
                }, ...cardKids)
                : dom("button", {
                  type: "button", class: "evo-ladder__card evo-ladder__card--btn",
                  title: trendLabel + (reason ? " — " + reason : ""),
                  "aria-label": name + ", " + statusWord + ". Open " + trendLabel,
                  dataset: { ladderTrigger: String(index), trendId: String(trendId) }
                }, ...cardKids);
              cardNode.addEventListener("click", fireSelect);
              triggers.push(cardNode);
              li.append(cardNode);
            } else {
              li.append(dom("span", { class: "evo-ladder__card", title: reason || undefined }, ...cardKids));
            }
          }
          list.append(li);
        });

        list.addEventListener("keydown", event => {
          if (!triggers.length || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
          const idx = triggers.indexOf(event.target);
          if (idx < 0) return;
          event.preventDefault();
          const nextIdx = event.key === "Home" ? 0
            : event.key === "End" ? triggers.length - 1
            : (idx + (event.key === "ArrowRight" ? 1 : -1) + triggers.length) % triggers.length;
          triggers[nextIdx]?.focus();
        });

        kids.push(list);
        wrap.replaceChildren(...kids);
        if (host.firstElementChild !== wrap || host.childNodes.length !== 1) host.replaceChildren(wrap);
      }

      const ctrl = {
        element: wrap,
        update(next = {}) { cfg = mergeUpdate(DEFAULTS, cfg, next); render(); },
        setDiscreet(on) { cfg.discreet = Boolean(on); render(); },
        destroy() {
          if (destroyed) return;
          destroyed = true;
          if (instances.get(host) === ctrl) { instances.delete(host); host.replaceChildren(); }
        }
      };
      setInstance(host, ctrl);
      render();
      return ctrl;
    }

    /* ========== 2. CreditPoolMeter: Evo.creditPoolMeter(host, options) ========== */
    function creditPoolMeter(host, options = {}) {
      if (!host || typeof host.replaceChildren !== "function") return null;
      clearInstance(host);
      const DEFAULTS = {
        label: "Credit pool",
        unit: "CU",
        decimals: 2,
        observed: null,
        observedAt: "",
        estimatedBurn: 0,
        unknownCount: 0,
        unknownUpperBound: 0,
        expiryLabel: "",
        paceLabel: "",
        dailyPace: null,
        paceFraction: null,
        showDetails: true,
        discreet: false,
        maskText: "•••"
      };
      let cfg = mergeInit(DEFAULTS, options);
      let destroyed = false;
      const rootId = uid("evo-pool");
      const wrap = dom("section", { class: "evo-pool" });

      function render() {
        if (destroyed) return;
        const discreet = Boolean(cfg.discreet);
        const mask = normalizeMaskText(cfg.maskText);
        const show = text => (discreet ? maskNumericText(String(text ?? ""), mask) : String(text ?? ""));
        const unit = String(cfg.unit ?? "").trim();
        const unitSuffix = unit ? " " + unit : "";
        const dp = Number.isInteger(cfg.decimals) ? cfg.decimals : 2;
        const observed = toNum(cfg.observed);
        const estBurn = Math.max(0, toNum(cfg.estimatedBurn) ?? 0);
        const unknownCount = Math.max(0, Math.round(toNum(cfg.unknownCount) ?? 0));
        const unknownBound = Math.max(0, toNum(cfg.unknownUpperBound) ?? 0);
        const isUnknown = observed === null;
        const label = show(cfg.label || "Credit pool");
        const observedAt = cfg.observedAt ? show(cfg.observedAt) : "";
        const expiryLabel = cfg.expiryLabel ? show(cfg.expiryLabel) : "";

        wrap.dataset.discreet = String(discreet);
        wrap.dataset.unknown = String(isUnknown);
        wrap.setAttribute("aria-label", label);

        const obsNode = dom("div", { class: "evo-pool__observed" });
        if (isUnknown) {
          obsNode.append(dom("span", { class: "evo-pool__unknown", text: "unknown" }));
        } else if (discreet) {
          obsNode.append(
            dom("span", { class: "evo-masked__glyph", "aria-hidden": "true", text: mask }),
            srOnly("hidden by Discreet Mode")
          );
        } else {
          obsNode.append(document.createTextNode(fmtNum(observed, dp)));
          if (unit) obsNode.append(dom("span", { class: "evo-pool__unit", text: unit }));
        }

        const head = dom("div", { class: "evo-pool__head" },
          dom("h3", { class: "evo-pool__title", id: rootId + "-title", text: label }),
          obsNode
        );

        const kids = [head];
        const subParts = [];
        if (observedAt) subParts.push("Observed " + observedAt);
        if (expiryLabel) subParts.push(expiryLabel);
        if (subParts.length) kids.push(dom("p", { class: "evo-pool__sub", text: subParts.join(" · ") }));

        // Compute three non-overlapping bands on one track: available floor, unknown upper bound, estimated burn.
        const total = observed && observed > 0 ? observed : 0;
        const clampedBurn = total > 0 ? Math.min(total, estBurn) : 0;
        const clampedUnknown = total > 0 ? Math.min(total - clampedBurn, unknownBound) : 0;
        const availFloor = total > 0 ? Math.max(0, total - clampedBurn - clampedUnknown) : 0;

        const availPct = total > 0 ? (availFloor / total) * 100 : 0;
        const unknownPct = total > 0 ? (clampedUnknown / total) * 100 : 0;
        const burnPct = total > 0 ? (clampedBurn / total) * 100 : 0;

        const trackAria = discreet
          ? label + ": balance and burn hidden by Discreet Mode"
          : isUnknown
            ? label + ": balance unknown, never rendered as zero"
            : label + ": " + fmtNum(observed, dp) + unitSuffix + " observed, "
              + fmtNum(estBurn, Math.min(4, Math.max(dp, 2))) + unitSuffix + " estimated burn"
              + (unknownCount > 0 ? ", " + unknownCount + (unknownCount === 1 ? " run" : " runs") + " with unknown " + (unit || "usage") : "");

        const track = dom("div", {
          class: "evo-pool__track",
          role: "img",
          "aria-label": trackAria,
          dataset: { unknown: String(isUnknown), masked: String(discreet) }
        });
        // Under Discreet Mode or unknown observed balance, emit NO positioned fill spans (zero side-channel length leak).
        if (!discreet && !isUnknown && total > 0) {
          // v1.18.0 r2: strictly sequential, non-overlapping segments [available | unknown | burn]. Each active band keeps a
          // visible minimum; the available band shrinks to absorb it. Shared edges use the same rounded percentage on both
          // sides (unknown's right inset === burn's width), so the later-painted burn band can never cover the unknown band.
          const round3 = v => Math.round(v * 1000) / 1000;
          const hasUnk = unknownPct > 0 || unknownCount > 0;
          const unkW = hasUnk ? round3(Math.min(100, unknownPct > 0 ? Math.max(1.5, unknownPct) : 2)) : 0;
          const burnW = burnPct > 0 ? round3(Math.max(0, Math.min(100 - unkW, Math.max(1, burnPct)))) : 0;
          const availW = round3(Math.max(0, 100 - burnW - unkW));
          const bAvail = dom("span", { class: "evo-pool__band evo-pool__band--available" });
          bAvail.style.width = availW + "%";
          track.append(bAvail);
          if (hasUnk) {
            const bUnk = dom("span", { class: "evo-pool__band evo-pool__band--unknown" });
            bUnk.style.left = availW + "%";
            bUnk.style.right = burnW + "%";
            track.append(bUnk);
          }
          if (burnW > 0) {
            const bBurn = dom("span", { class: "evo-pool__band evo-pool__band--burn" });
            bBurn.style.right = "0";
            bBurn.style.width = burnW + "%";
            track.append(bBurn);
          }
        }
        kids.push(track);

        const valStr = (v, decimals = dp) => v === null ? "unknown" : (discreet ? mask : fmtNum(v, decimals) + unitSuffix);
        const legend = dom("div", { class: "evo-pool__legend" },
          dom("span", { class: "evo-pool__legend-item" },
            dom("i", { class: "evo-pool__swatch evo-pool__swatch--available", "aria-hidden": "true" }),
            "Observed " + valStr(observed, dp)
          ),
          dom("span", { class: "evo-pool__legend-item" },
            dom("i", { class: "evo-pool__swatch evo-pool__swatch--burn", "aria-hidden": "true" }),
            "Est. burn " + valStr(estBurn, estBurn > 0 && estBurn < 1 ? 4 : dp)
          ),
          dom("span", { class: "evo-pool__legend-item" },
            dom("i", { class: "evo-pool__swatch evo-pool__swatch--unknown", "aria-hidden": "true" }),
            unknownCount > 0
              ? (discreet ? "Unknown band " + mask : unknownCount + (unknownCount === 1 ? " unknown run" : " unknown runs") + (unknownBound > 0 ? " (≤ " + fmtNum(unknownBound, 2) + unitSuffix + ")" : ""))
              : "Unknown band: none"
          )
        );
        kids.push(legend);

        // Optional expiry pace bar.
        const paceVal = toNum(cfg.dailyPace);
        const explicitPaceFrac = toNum(cfg.paceFraction);
        const hasPace = paceVal !== null || explicitPaceFrac !== null || Boolean(cfg.paceLabel);
        if (hasPace) {
          const paceId = rootId + "-pace";
          const paceTitle = show(cfg.paceLabel || "Expiry pace");
          const frac = explicitPaceFrac !== null
            ? Math.max(0, Math.min(1, explicitPaceFrac))
            : (paceVal && paceVal > 0 ? Math.max(0, Math.min(1, estBurn / paceVal)) : 0);
          const paceReadout = discreet
            ? mask
            : (paceVal !== null ? fmtNum(estBurn, estBurn > 0 && estBurn < 1 ? 4 : dp) + " of " + fmtNum(paceVal, 1) + unitSuffix + "/day" : Math.round(frac * 100) + "%");
          const paceTrack = dom("div", {
            class: "evo-pool__pace-track",
            role: "progressbar",
            "aria-labelledby": paceId,
            "aria-valuemin": "0",
            "aria-valuemax": "100",
            "aria-valuetext": discreet ? "hidden by Discreet Mode" : paceReadout,
            dataset: { masked: String(discreet) }
          });
          if (!discreet && !isUnknown) paceTrack.setAttribute("aria-valuenow", String(Math.round(frac * 100)));
          const paceFill = dom("span", { class: "evo-pool__pace-fill" });
          paceFill.style.width = discreet ? "100%" : (isUnknown ? "0%" : (frac * 100).toFixed(2) + "%");
          paceTrack.append(paceFill);
          kids.push(dom("div", { class: "evo-pool__pace" },
            dom("div", { class: "evo-pool__pace-head" },
              dom("span", { id: paceId, text: paceTitle }),
              dom("span", { class: "evo-pool__pace-val", text: paceReadout })
            ),
            paceTrack
          ));
        }

        if (cfg.showDetails) {
          const kv = dom("dl", { class: "evo-pool__kv" },
            dom("dt", { text: "Owner observation" }),
            dom("dd", { text: valStr(observed, dp) + (observedAt ? " · " + observedAt : "") }),
            dom("dt", { text: "Estimated burn since" }),
            dom("dd", { text: valStr(estBurn, estBurn > 0 && estBurn < 1 ? 4 : dp) }),
            dom("dt", { text: "Unknown runs" }),
            dom("dd", { text: discreet ? mask : (unknownCount ? unknownCount + " (never summed as 0)" : "0") }),
            dom("dt", { text: "Estimated available" }),
            dom("dd", { text: isUnknown ? "unknown" : (discreet ? mask : (unknownBound > 0 ? fmtNum(availFloor, dp) + " – " + fmtNum(Math.max(0, total - clampedBurn), dp) + unitSuffix : fmtNum(Math.max(0, total - clampedBurn), dp) + unitSuffix)) })
          );
          kids.push(dom("details", { class: "evo-pool__details" },
            dom("summary", { text: "Pool breakdown" }),
            kv
          ));
        }

        wrap.replaceChildren(...kids);
        if (host.firstElementChild !== wrap || host.childNodes.length !== 1) host.replaceChildren(wrap);
      }

      const ctrl = {
        element: wrap,
        update(next = {}) { cfg = mergeUpdate(DEFAULTS, cfg, next); render(); },
        setDiscreet(on) { cfg.discreet = Boolean(on); render(); },
        destroy() {
          if (destroyed) return;
          destroyed = true;
          if (instances.get(host) === ctrl) { instances.delete(host); host.replaceChildren(); }
        }
      };
      setInstance(host, ctrl);
      render();
      return ctrl;
    }

    /* ========== 3. FreshnessStamp: Evo.freshnessStamp(host, options) ========== */
    function freshnessStamp(host, options = {}) {
      if (!host || typeof host.replaceChildren !== "function") return null;
      clearInstance(host);
      const DEFAULTS = {
        source: "Source",
        observedAt: null,
        staleAfterSeconds: 900,
        now: null,
        dateOnly: false,
        offline: false,
        prefix: "",
        lastGood: "",
        interactive: false,
        dialogTarget: "",
        live: false,
        tickMs: 30000,
        onInspect: null
      };
      let cfg = mergeInit(DEFAULTS, options);
      let destroyed = false;
      let timer = null;
      let lastStatus = null;
      let node = null;

      function evaluate() {
        const obsMs = parseTimeMs(cfg.observedAt);
        const limit = Number.isFinite(Number(cfg.staleAfterSeconds)) ? Math.max(0, Number(cfg.staleAfterSeconds)) : 900;
        const refMs = cfg.now !== null && cfg.now !== undefined ? parseTimeMs(cfg.now) : Date.now();
        if (cfg.offline) {
          const ageSeconds = Number.isFinite(obsMs) && Number.isFinite(refMs) ? Math.max(0, (refMs - obsMs) / 1000) : NaN;
          return { status: "offline", ageSeconds, staleAfterSeconds: limit, observedAt: Number.isFinite(obsMs) ? new Date(obsMs).toISOString() : null, observedMs: obsMs, source: String(cfg.source || "Source"), isStale: true, lastGood: cfg.lastGood ? String(cfg.lastGood) : "" };
        }
        if (!Number.isFinite(obsMs) || !Number.isFinite(refMs)) {
          return { status: "unknown", ageSeconds: NaN, staleAfterSeconds: limit, observedAt: null, observedMs: NaN, source: String(cfg.source || "Source"), isStale: true, lastGood: cfg.lastGood ? String(cfg.lastGood) : "" };
        }
        const ageSeconds = Math.max(0, (refMs - obsMs) / 1000);
        const status = ageSeconds <= limit ? "fresh" : "stale";
        return { status, ageSeconds, staleAfterSeconds: limit, observedAt: new Date(obsMs).toISOString(), observedMs: obsMs, source: String(cfg.source || "Source"), isStale: status !== "fresh", lastGood: cfg.lastGood ? String(cfg.lastGood) : "" };
      }

      function render() {
        if (destroyed) return;
        const st = evaluate();
        const isBtn = Boolean(cfg.interactive || typeof cfg.onInspect === "function" || cfg.dialogTarget);
        const tag = isBtn ? "button" : "span";
        if (!node || node.tagName.toLowerCase() !== tag) {
          node = document.createElement(tag);
          if (isBtn) {
            node.type = "button";
            node.addEventListener("click", () => {
              const current = evaluate();
              dispatch(host, "evo:freshness-inspect", current);
              if (typeof cfg.onInspect === "function") {
                try { cfg.onInspect(current); } catch (err) { console.error(err); }
              }
            });
          }
        }
        node.className = "evo-freshness" + (isBtn ? " evo-freshness--interactive" : "");
        node.dataset.state = st.status;
        if (cfg.dialogTarget && isBtn) {
          node.setAttribute("data-evo-dialog-open", String(cfg.dialogTarget));
          node.setAttribute("aria-haspopup", "dialog");
        } else {
          node.removeAttribute("data-evo-dialog-open");
          node.removeAttribute("aria-haspopup");
        }

        const when = formatUtcStamp(st.observedMs, Boolean(cfg.dateOnly));
        const ageTxt = formatAge(st.ageSeconds);
        const thresholdTxt = formatAge(st.staleAfterSeconds);
        const tipParts = [st.source];
        if (st.observedAt) tipParts.push("observed " + when + (cfg.dateOnly ? "" : " (" + ageTxt + " ago)"));
        else tipParts.push("observation time unknown");
        tipParts.push("stale after " + thresholdTxt);
        if (st.status !== "fresh" && st.lastGood) tipParts.push("retaining last good: " + st.lastGood);
        const tooltip = tipParts.join(" · ");
        node.title = tooltip;
        node.setAttribute("aria-label", st.status.charAt(0).toUpperCase() + st.status.slice(1) + ": " + tooltip);

        const tone = st.status === "fresh" ? "positive" : st.status === "stale" ? "caution" : st.status === "offline" ? "negative" : "off";
        const kids = [ledNode(tone)];
        if (cfg.prefix) kids.push(dom("span", { text: String(cfg.prefix) + " " }));

        if (st.status === "fresh") {
          kids.push(srOnly("Fresh, "));
        } else if (st.status === "stale") {
          kids.push(dom("span", { class: "evo-freshness__state", text: "Stale" }), dom("span", { class: "evo-freshness__sep", text: "·", "aria-hidden": "true" }));
        } else if (st.status === "offline") {
          kids.push(dom("span", { class: "evo-freshness__state", text: "Offline" }), dom("span", { class: "evo-freshness__sep", text: "·", "aria-hidden": "true" }));
        } else {
          kids.push(dom("span", { class: "evo-freshness__state", text: "Age unknown" }));
        }

        if (st.observedAt) {
          kids.push(dom("time", { class: "evo-freshness__time", datetime: st.observedAt, text: when }));
          if (!cfg.dateOnly) {
            kids.push(
              dom("span", { class: "evo-freshness__sep", text: "·", "aria-hidden": "true" }),
              dom("span", { class: "evo-freshness__age", text: ageTxt })
            );
          }
        }
        node.replaceChildren(...kids);
        if (host.firstElementChild !== node || host.childNodes.length !== 1) host.replaceChildren(node);

        if (lastStatus !== null && lastStatus !== st.status) {
          dispatch(host, "evo:freshness-change", st);
        }
        lastStatus = st.status;
      }

      function syncTimer() {
        if (timer) { clearInterval(timer); timer = null; }
        if (!destroyed && cfg.live && cfg.now === null) {
          const interval = Math.max(1000, Number(cfg.tickMs) || 30000);
          timer = setInterval(render, interval);
        }
      }

      const ctrl = {
        get element() { return node; },
        state: evaluate,
        setNow(ts) { cfg.now = ts ?? null; render(); syncTimer(); },
        update(next = {}) { cfg = mergeUpdate(DEFAULTS, cfg, next); render(); syncTimer(); },
        destroy() {
          if (destroyed) return;
          destroyed = true;
          if (timer) { clearInterval(timer); timer = null; }
          if (instances.get(host) === ctrl) { instances.delete(host); host.replaceChildren(); }
        }
      };
      setInstance(host, ctrl);
      render();
      syncTimer();
      return ctrl;
    }

    /* ========== 4. AppCodeRecipe: Evo.appCodeRecipe(host, options) ========== */
    function appCodeRecipe(host, options = {}) {
      if (!host || typeof host.replaceChildren !== "function") return null;
      clearInstance(host);
      const DEFAULTS = {
        title: "",
        purpose: "",
        variants: [], // [{ id, label, code, copyLabel?, receipt? }]
        activeVariant: null,
        verifiedAt: "",
        verifiedLabel: "",
        draft: false,
        inlineQuickCopy: false,
        toast: true,
        discreet: false,
        maskText: "•••",
        onCopy: null
      };
      let cfg = mergeInit(DEFAULTS, options);
      let activeId = cfg.activeVariant || null;
      let destroyed = false;
      const rootId = uid("evo-recipe");
      const wrap = dom("article", { class: "evo-recipe" });
      let liveNode = null;
      let activeCopyBtn = null;

      function getVariants() {
        if (Array.isArray(cfg.variants) && cfg.variants.length) return cfg.variants.filter(Boolean);
        const fallback = [];
        if (cfg.command) fallback.push({ id: "dry-run", label: "Dry-run", code: String(cfg.command), copyLabel: "Copy dry-run", receipt: "Dry-run command copied" });
        if (cfg.prompt) fallback.push({ id: "prompt", label: "Prompt", code: String(cfg.prompt), copyLabel: "Copy prompt", receipt: "Agent prompt copied" });
        return fallback;
      }

      function resolvedVariant(variants) {
        return variants.find(v => v.id === activeId) || variants[0] || null;
      }

      function reportCopy(button, ok, receiptMsg) {
        if (!liveNode) return;
        const prevTimer = copyTimers.get(wrap);
        if (prevTimer) clearTimeout(prevTimer);
        if (button) {
          button.removeAttribute("data-copied");
          button.removeAttribute("data-failed");
        }
        let msg = ok ? "Copied" : "Copy failed";
        if (msg === lastLiveCopyMsg) msg += "\u00A0";
        lastLiveCopyMsg = msg;
        liveNode.textContent = "";
        liveNode.dataset.state = ok ? "copied" : "failed";
        if (button) button.setAttribute(ok ? "data-copied" : "data-failed", "");
        const announce = () => { if (!destroyed && liveNode) liveNode.textContent = msg; };
        if (typeof requestAnimationFrame === "function") requestAnimationFrame(announce);
        else announce();
        if (ok && cfg.toast !== false && typeof toast === "function") {
          toast({ title: receiptMsg || "Copied to clipboard", tone: "positive", duration: 2400 });
        }
        copyTimers.set(wrap, setTimeout(() => {
          if (destroyed) return;
          if (button) {
            button.removeAttribute("data-copied");
            button.removeAttribute("data-failed");
          }
          if (liveNode) {
            liveNode.textContent = "";
            liveNode.removeAttribute("data-state");
          }
        }, 2000));
      }

      async function performCopy(variant, triggerBtn) {
        if (!variant) return false;
        const doc = host.ownerDocument || document;
        const isPageDiscreet = () =>
          doc?.documentElement?.getAttribute?.("data-evo-discreet") === "on" ||
          Boolean(host.closest?.('[data-evo-discreet="on"]'));
        const discreetAtStart = Boolean(cfg.discreet) || isPageDiscreet();
        const maskAtStart = normalizeMaskText(cfg.maskText);
        const rawCode = String(variant.code ?? "");
        const getPayloadText = () => {
          const d = Boolean(cfg.discreet) || isPageDiscreet();
          return d ? maskNumericText(rawCode, normalizeMaskText(cfg.maskText)) : rawCode;
        };
        const ok = await writeClipboard(getPayloadText);
        // v1.18.0 r2/r3/r5: re-check live cfg.discreet AND page-level Discreet Mode AFTER await so enabling privacy
        // mid-copy never displays unmasked numbers in the toast, fallback clipboard write, or event detail.
        const liveDiscreet = Boolean(cfg.discreet) || isPageDiscreet();
        const liveMask = normalizeMaskText(cfg.maskText);
        const finalText = getPayloadText();
        const rawReceipt = variant.receipt ? String(variant.receipt) : (variant.label ? String(variant.label) + " copied" : "Copied");
        const receipt = liveDiscreet ? maskNumericText(rawReceipt, liveMask) : rawReceipt;
        reportCopy(triggerBtn || activeCopyBtn, ok, receipt);
        const detail = {
          variantId: String(variant.id || ""),
          label: liveDiscreet ? maskNumericText(String(variant.label || ""), liveMask) : String(variant.label || ""),
          text: finalText,
          ok,
          masked: discreetAtStart || liveDiscreet
        };
        dispatch(host, "evo:recipe-copy", detail);
        if (typeof cfg.onCopy === "function") {
          try { cfg.onCopy(detail); } catch (err) { console.error(err); }
        }
        return ok;
      }

      function render(opts = {}) {
        if (destroyed) return;
        const doc = host.ownerDocument || document;
        const activeEl = doc.activeElement;
        const focusVariant = opts.focusVariant || (activeEl && wrap.contains(activeEl) ? activeEl.getAttribute("data-recipe-variant") : null);
        const discreet = Boolean(cfg.discreet);
        const mask = normalizeMaskText(cfg.maskText);
        const show = text => (discreet ? maskNumericText(String(text ?? ""), mask) : String(text ?? ""));
        const variants = getVariants();
        const current = resolvedVariant(variants);
        if (current) activeId = current.id;

        wrap.dataset.discreet = String(discreet);
        wrap.dataset.draft = String(Boolean(cfg.draft));

        const kids = [];
        const hasBadges = Boolean(cfg.verifiedAt || cfg.verifiedLabel || cfg.draft);
        if (cfg.title || cfg.purpose || hasBadges) {
          const headKids = [];
          if (cfg.title || cfg.purpose) {
            const tKids = [];
            if (cfg.title) tKids.push(dom("h3", { class: "evo-recipe__title", text: show(cfg.title) }));
            if (cfg.purpose) tKids.push(dom("p", { class: "evo-recipe__purpose", text: show(cfg.purpose) }));
            headKids.push(dom("div", { class: "evo-recipe__titles" }, ...tKids));
          }
          if (hasBadges) {
            const badges = dom("div", { class: "evo-recipe__badges" });
            if (cfg.draft) {
              badges.append(dom("span", { class: "evo-recipe__badge", dataset: { verified: "draft" } },
                ledNode("caution"), "Draft · unverified"));
            } else if (cfg.verifiedAt || cfg.verifiedLabel) {
              const vText = cfg.verifiedLabel ? show(cfg.verifiedLabel) : ("Verified " + show(cfg.verifiedAt));
              badges.append(dom("span", { class: "evo-recipe__badge", dataset: { verified: "true" } },
                ledNode("positive"), vText));
            }
            headKids.push(badges);
          }
          kids.push(dom("div", { class: "evo-recipe__head" }, ...headKids));
        }

        if (variants.length > 1) {
          const presetBar = dom("div", { class: "evo-presets", role: "group", "aria-label": "Recipe variant" });
          const buttons = variants.map(v => {
            const selected = v.id === current?.id;
            const btn = dom("button", {
              type: "button", class: "evo-preset", "data-evo-controlled": true,
              "aria-pressed": String(selected),
              tabindex: selected ? "0" : "-1",
              dataset: { recipeVariant: String(v.id) },
              text: show(v.label || v.id)
            });
            btn.addEventListener("click", () => {
              activeId = v.id;
              render({ focusVariant: String(v.id) });
            });
            return btn;
          });
          presetBar.addEventListener("keydown", event => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
            const idx = buttons.indexOf(event.target);
            if (idx < 0) return;
            event.preventDefault();
            const nextIdx = event.key === "Home" ? 0
              : event.key === "End" ? buttons.length - 1
              : (idx + (event.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
            const target = variants[nextIdx];
            if (target) {
              activeId = target.id;
              render({ focusVariant: String(target.id) });
            }
          });
          presetBar.append(...buttons);
          kids.push(dom("div", { class: "evo-recipe__bar" }, presetBar));
        }

        const codeId = rootId + "-code";
        const codeText = current ? show(current.code ?? "") : "";
        const pre = dom("pre", {
          id: codeId, class: "evo-recipe__pre", tabindex: "0",
          "aria-label": (cfg.title ? show(cfg.title) + " " : "") + (current?.label ? show(current.label) : "Command")
        }, dom("code", { text: codeText }));
        kids.push(pre);

        const actions = dom("div", { class: "evo-recipe__actions" });
        liveNode = dom("span", { class: "evo-recipe__live", role: "status" });

        if (cfg.inlineQuickCopy && variants.length > 1) {
          variants.forEach((v, idx) => {
            const labelText = show(v.copyLabel || ("Copy " + (v.label || v.id)));
            const btn = dom("button", {
              type: "button",
              class: "evo-key evo-key--sm" + (idx === 0 ? " evo-key--primary" : ""),
              dataset: { recipeCopy: String(v.id) },
              text: labelText
            });
            btn.addEventListener("click", () => { performCopy(v, btn); });
            if (v.id === current?.id) activeCopyBtn = btn;
            actions.append(btn);
          });
          actions.append(liveNode);
        } else if (current) {
          const labelText = show(current.copyLabel || ("Copy " + (current.label || "command")));
          activeCopyBtn = dom("button", {
            type: "button", class: "evo-key evo-key--sm evo-key--primary",
            dataset: { recipeCopy: String(current.id) },
            text: labelText
          });
          activeCopyBtn.addEventListener("click", () => { performCopy(current, activeCopyBtn); });
          actions.append(dom("span", { class: "evo-recipe__copy-wrap" }, activeCopyBtn, liveNode));
        }

        kids.push(actions);
        wrap.replaceChildren(...kids);
        if (host.firstElementChild !== wrap || host.childNodes.length !== 1) host.replaceChildren(wrap);

        if (focusVariant) {
          wrap.querySelector('[data-recipe-variant="' + focusVariant.replace(/"/g, '\\"') + '"]')?.focus({ preventScroll: true });
        }
      }

      const ctrl = {
        element: wrap,
        activeVariant() { return activeId; },
        setVariant(id) { activeId = id; render(); },
        copy(variantId) {
          const variants = getVariants();
          const target = variantId ? variants.find(v => v.id === variantId) : resolvedVariant(variants);
          return performCopy(target, activeCopyBtn);
        },
        setDiscreet(on) { cfg.discreet = Boolean(on); render(); },
        update(next = {}) {
          cfg = mergeUpdate(DEFAULTS, cfg, next);
          if (next && next.activeVariant !== undefined) activeId = next.activeVariant;
          render();
        },
        destroy() {
          if (destroyed) return;
          destroyed = true;
          const t = copyTimers.get(wrap);
          if (t) { clearTimeout(t); copyTimers.delete(wrap); }
          if (instances.get(host) === ctrl) { instances.delete(host); host.replaceChildren(); }
        }
      };
      setInstance(host, ctrl);
      render();
      return ctrl;
    }

    /* ========== 5. MaskedValue & Single-Projection Discreet Engine ========== */
    function maskText(text, masked = true, maskTextStr = "•••") {
      return masked ? maskNumericText(text, normalizeMaskText(maskTextStr)) : text;
    }
    function maskData(data, masked = true, maskTextStr = "•••") {
      return sanitizeDiscreetData(data, Boolean(masked), normalizeMaskText(maskTextStr));
    }

    function createDiscreet(options = {}) {
      let enabled = options.enabled === true; // Defaults OFF!
      let maskStr = normalizeMaskText(options.maskText);
      let revision = 0;
      const listeners = new Set();
      const boundCtrls = new Set();
      const docTarget = options.documentTarget === false ? null : (options.documentTarget || null);

      const syncDoc = () => {
        if (!docTarget?.setAttribute) return;
        if (enabled) docTarget.setAttribute("data-evo-discreet", "on");
        else docTarget.removeAttribute("data-evo-discreet");
        dispatch(docTarget, "evo:discreet", { enabled, maskText: maskStr, revision });
      };
      const notify = () => {
        revision++;
        for (const ctrl of [...boundCtrls]) {
          if (typeof ctrl?.setDiscreet === "function") {
            try { ctrl.setDiscreet(enabled); } catch (err) { console.error(err); }
          }
        }
        for (const fn of [...listeners]) {
          try { fn(enabled, { enabled, maskText: maskStr, revision }); } catch (err) { console.error(err); }
        }
        if (typeof options.onChange === "function") {
          try { options.onChange(enabled, { enabled, maskText: maskStr, revision }); } catch (err) { console.error(err); }
        }
        syncDoc();
      };
      if (docTarget) syncDoc();

      const projection = {
        get enabled() { return enabled; },
        get maskText() { return maskStr; },
        get revision() { return revision; },
        isEnabled: () => enabled,
        set(on) {
          const next = Boolean(on);
          if (next === enabled) return enabled;
          enabled = next;
          notify();
          return enabled;
        },
        toggle() { return projection.set(!enabled); },
        setMaskText(next) { maskStr = normalizeMaskText(next); notify(); },
        text(raw) {
          if (raw === null || raw === undefined) return "";
          return enabled ? maskNumericText(String(raw), maskStr) : String(raw);
        },
        value(raw, { unit = "", decimals, unknownLabel = "unknown" } = {}) {
          if (raw === null || raw === undefined || raw === "") return unknownLabel;
          if (enabled) return maskStr;
          const n = toNum(raw);
          const core = n !== null ? fmtNum(n, decimals) : String(raw);
          return unit ? core + " " + unit : core;
        },
        // Charts MUST call fraction() so bar lengths flatten to null when Discreet Mode is ON.
        fraction(ratio) {
          if (enabled) return null;
          const n = toNum(ratio);
          return n === null ? null : Math.max(0, Math.min(1, n));
        },
        copyPayload(raw) {
          return enabled ? maskNumericText(String(raw ?? ""), maskStr) : String(raw ?? "");
        },
        assistantContext(context) {
          const clean = sanitizeDiscreetData(context, enabled, maskStr);
          if (clean && typeof clean === "object" && !Array.isArray(clean)) {
            clean.discreet = enabled;
            clean.discreetRevision = revision;
          }
          return clean;
        },
        bind(ctrl) {
          if (!ctrl || typeof ctrl.setDiscreet !== "function") return () => {};
          boundCtrls.add(ctrl);
          ctrl.setDiscreet(enabled);
          return () => { boundCtrls.delete(ctrl); };
        },
        subscribe(fn) {
          if (typeof fn !== "function") return () => {};
          listeners.add(fn);
          return () => { listeners.delete(fn); };
        }
      };
      return projection;
    }

    function maskedValue(host, options = {}) {
      if (!host || typeof host.replaceChildren !== "function") return null;
      clearInstance(host);
      const DEFAULTS = {
        value: null,
        unit: "",
        decimals: null,
        unknownLabel: "unknown",
        label: "",
        kind: "text", // "text" | "bar"
        fraction: null, // 0..1 when kind === "bar"
        tone: "accent",
        discreet: false,
        maskText: "•••",
        hiddenLabel: "hidden by Discreet Mode",
        projection: null
      };
      let cfg = mergeInit(DEFAULTS, options);
      if (cfg.projection && typeof cfg.projection.isEnabled === "function") {
        cfg.discreet = cfg.projection.isEnabled();
        if (options.maskText === undefined) cfg.maskText = cfg.projection.maskText;
      }
      let destroyed = false;
      let unbind = null;
      const wrap = dom("span", { class: "evo-masked" });

      function bindProjection() {
        if (unbind) { unbind(); unbind = null; }
        if (cfg.projection && typeof cfg.projection.bind === "function") {
          unbind = cfg.projection.bind(ctrl);
        }
      }

      function render() {
        if (destroyed) return;
        const discreet = Boolean(cfg.discreet);
        const mask = normalizeMaskText(cfg.maskText);
        const isBar = cfg.kind === "bar";
        const tone = VALID_TONES.has(cfg.tone) ? cfg.tone : "accent";
        const unit = String(cfg.unit ?? "").trim();
        const isUnknown = cfg.value === null || cfg.value === undefined || cfg.value === "";
        const numVal = toNum(cfg.value);
        const formatted = isUnknown
          ? String(cfg.unknownLabel || "unknown")
          : (numVal !== null ? fmtNum(numVal, Number.isInteger(cfg.decimals) ? cfg.decimals : undefined) : String(cfg.value))
            + (unit ? " " + unit : "");

        wrap.className = "evo-masked" + (isBar ? " evo-masked--bar" : "");
        wrap.dataset.masked = String(discreet);
        wrap.dataset.unknown = String(isUnknown);
        wrap.dataset.tone = tone;
        if (discreet) wrap.title = String(cfg.hiddenLabel || "Hidden by Discreet Mode");
        else wrap.removeAttribute("title");

        if (isBar) {
          const frac = toNum(cfg.fraction);
          const pct = discreet ? 100 : (frac === null ? 0 : Math.max(0, Math.min(100, frac * 100)));
          const track = dom("span", { class: "evo-masked__track", "aria-hidden": "true" });
          const fill = dom("span", { class: "evo-masked__fill" });
          fill.style.width = pct.toFixed(1) + "%";
          track.append(fill);
          const valSpan = dom("span", { class: "evo-masked__val" });
          if (discreet) {
            valSpan.append(dom("span", { "aria-hidden": "true", text: mask }), srOnly(String(cfg.hiddenLabel || "hidden by Discreet Mode")));
          } else if (isUnknown) {
            valSpan.append(dom("span", { class: "evo-masked__unknown", text: formatted }));
          } else {
            valSpan.textContent = formatted;
          }
          const barLabel = cfg.label ? (discreet ? maskNumericText(String(cfg.label), mask) : String(cfg.label)) : "";
          wrap.setAttribute("role", "img");
          wrap.setAttribute("aria-label", (barLabel ? barLabel + ": " : "") + (discreet ? String(cfg.hiddenLabel || "hidden by Discreet Mode") : formatted));
          wrap.replaceChildren(track, valSpan);
        } else {
          wrap.removeAttribute("role");
          wrap.removeAttribute("aria-label");
          if (discreet) {
            wrap.replaceChildren(
              dom("span", { class: "evo-masked__glyph", "aria-hidden": "true", text: mask }),
              srOnly(String(cfg.hiddenLabel || "hidden by Discreet Mode"))
            );
          } else if (isUnknown) {
            wrap.replaceChildren(dom("span", { class: "evo-masked__unknown", text: formatted }));
          } else {
            wrap.replaceChildren(dom("span", { class: "evo-num", text: formatted }));
          }
        }
        if (host.firstElementChild !== wrap || host.childNodes.length !== 1) host.replaceChildren(wrap);
      }

      const ctrl = {
        element: wrap,
        text() {
          const discreet = Boolean(cfg.discreet);
          if (discreet) return normalizeMaskText(cfg.maskText);
          if (cfg.value === null || cfg.value === undefined || cfg.value === "") return String(cfg.unknownLabel || "unknown");
          const numVal = toNum(cfg.value);
          const unit = String(cfg.unit ?? "").trim();
          return (numVal !== null ? fmtNum(numVal, Number.isInteger(cfg.decimals) ? cfg.decimals : undefined) : String(cfg.value)) + (unit ? " " + unit : "");
        },
        setDiscreet(on) { cfg.discreet = Boolean(on); render(); },
        update(next = {}) {
          const prevProj = cfg.projection;
          cfg = mergeUpdate(DEFAULTS, cfg, next);
          if (cfg.projection && typeof cfg.projection.isEnabled === "function") {
            if (next.discreet === undefined) cfg.discreet = cfg.projection.isEnabled();
            if (next.maskText === undefined) cfg.maskText = cfg.projection.maskText;
          }
          if (cfg.projection !== prevProj) bindProjection();
          render();
        },
        destroy() {
          if (destroyed) return;
          destroyed = true;
          if (unbind) { unbind(); unbind = null; }
          if (instances.get(host) === ctrl) { instances.delete(host); host.replaceChildren(); }
        }
      };
      setInstance(host, ctrl);
      bindProjection();
      render();
      return ctrl;
    }

    /* Declarative hydration called by Evo.init(scope). */
    function initOps(scope) {
      if (typeof scope?.querySelectorAll !== "function") return;
      const pick = sel => {
        const list = [...scope.querySelectorAll(sel)];
        if (scope.matches?.(sel)) list.unshift(scope);
        return list;
      };
      for (const node of pick("[data-evo-ladder]")) {
        if (instances.has(node)) continue;
        const data = safeJson(node.getAttribute("data-evo-ladder"));
        if (data) attemptLadder(node, data);
      }
      for (const node of pick("[data-evo-pool]")) {
        if (instances.has(node)) continue;
        const data = safeJson(node.getAttribute("data-evo-pool"));
        if (data) creditPoolMeter(node, data);
      }
      for (const node of pick("[data-evo-freshness]")) {
        if (instances.has(node)) continue;
        const raw = node.getAttribute("data-evo-freshness");
        const data = safeJson(raw);
        if (data) freshnessStamp(node, data);
        else freshnessStamp(node, {
          source: node.getAttribute("data-source") || "Source",
          observedAt: raw || node.getAttribute("data-observed-at") || null,
          staleAfterSeconds: node.hasAttribute("data-stale-after") ? Number(node.getAttribute("data-stale-after")) : 900,
          now: node.getAttribute("data-now") || null,
          dateOnly: node.hasAttribute("data-date-only"),
          offline: node.getAttribute("data-offline") === "true"
        });
      }
      for (const node of pick("[data-evo-recipe]")) {
        if (instances.has(node)) continue;
        const data = safeJson(node.getAttribute("data-evo-recipe"));
        if (data) appCodeRecipe(node, data);
      }
      for (const node of pick("[data-evo-masked]")) {
        if (instances.has(node)) continue;
        const raw = node.getAttribute("data-evo-masked");
        const data = safeJson(raw);
        if (data) maskedValue(node, data);
        else maskedValue(node, {
          value: raw === "" || raw === "null" ? null : raw,
          unit: node.getAttribute("data-unit") || "",
          kind: node.getAttribute("data-kind") || "text",
          fraction: node.hasAttribute("data-fraction") ? Number(node.getAttribute("data-fraction")) : null,
          discreet: node.getAttribute("data-discreet") === "true",
          maskText: node.getAttribute("data-mask-text") || "•••"
        });
      }
    }

    return { attemptLadder, creditPoolMeter, freshnessStamp, appCodeRecipe, maskedValue, createDiscreet, maskText, maskData, initOps };
  })();
  function attemptLadder(host, options) { return opsKit.attemptLadder(host, options); }
  function creditPoolMeter(host, options) { return opsKit.creditPoolMeter(host, options); }
  function freshnessStamp(host, options) { return opsKit.freshnessStamp(host, options); }
  function appCodeRecipe(host, options) { return opsKit.appCodeRecipe(host, options); }
  function maskedValue(host, options) { return opsKit.maskedValue(host, options); }
  function createDiscreet(options) { return opsKit.createDiscreet(options); }
  function maskText(text, masked, mask) { return opsKit.maskText(text, masked, mask); }
  function maskData(data, masked, mask) { return opsKit.maskData(data, masked, mask); }
  function initOps(scope) { return opsKit.initOps(scope); }

  /* ---------- v1.19.0 Guided Studio docs primitives ----------
     Zero-dependency runtimes for DocSummaryStrip, DepthToggle, ArchDiagram, WorkflowRail, ApiPropertyTable, DocSearch,
     the scoped Evo.docsAppearance and the contextual Evo.docsDrawer. Every primitive is generic and caller-driven: no subject
     names, routing tables or crawlers live here. Untrusted strings go through textContent or text nodes only, and every href
     passes one allowlist (root-relative "/..." that is not "//" or "/\", or http(s)://). */
  const docsKit = (function () {
    const SVG_NS = "http://www.w3.org/2000/svg";
    const instances = new WeakMap();
    const diagrams = new WeakMap();
    const scopes = new WeakMap();
    const drawers = new WeakMap();
    let seq = 0;
    const uid = prefix => "evo-" + prefix + "-" + (++seq).toString(36);
    const own = (object, key) => typeof key === "string" && Object.hasOwn(object, key);
    /* Rex R1 B2: untrusted fields are only ever strings, numbers, booleans or bigints. Objects (including null-prototype ones
       or { toString: null }) and symbols become "", so String() never runs a caller's toString/valueOf or throws. */
    const safeText = value => typeof value === "string" ? value
      : typeof value === "number" || typeof value === "boolean" || typeof value === "bigint" ? String(value) : "";
    const str = safeText;
    const list = value => Array.isArray(value) ? value : [];
    const isEl = node => Boolean(node && node.nodeType === 1 && typeof node.getAttribute === "function");
    const docOf = node => node?.ownerDocument || document;
    const winOf = node => docOf(node).defaultView || window;
    const reduced = node => Boolean(winOf(node).matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
    const COLOR_MODE_KEY = "evo.docsDrawer.colorMode";

    function storage(key, value) {
      try {
        if (value === undefined) return window.localStorage.getItem(key);
        if (value === null) window.localStorage.removeItem(key);
        else window.localStorage.setItem(key, value);
      } catch { return null; }
      return null;
    }

    function fire(node, type, detail) {
      const View = winOf(node);
      const Ctor = View.CustomEvent || CustomEvent;
      node.dispatchEvent(new Ctor(type, { bubbles: true, detail }));
    }

    // Builds an element from a tag, attributes and children. "text" always lands as textContent; nothing is parsed as HTML.
    function make(doc, tag, attrs = {}, ...kids) {
      const node = doc.createElement(tag);
      for (const [key, value] of Object.entries(attrs)) {
        if (value === undefined || value === null || value === false) continue;
        if (key === "class") node.className = value;
        else if (key === "text") node.textContent = str(value);
        else if (key === "hidden") node.hidden = Boolean(value);
        else node.setAttribute(key, value === true ? "" : String(value));
      }
      for (const kid of kids.flat()) {
        if (kid === null || kid === undefined || kid === false) continue;
        node.append(typeof kid === "string" ? doc.createTextNode(kid) : kid);
      }
      return node;
    }
    function svg(doc, tag, attrs = {}) {
      const node = doc.createElementNS(SVG_NS, tag);
      for (const [key, value] of Object.entries(attrs)) if (value !== undefined && value !== null) node.setAttribute(key, String(value));
      return node;
    }
    const ICONS = {
      search: ["M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z", "m20 20-3.5-3.5"],
      ext: ["M7 17 17 7", "M8 7h9v9"],
      x: ["M6 6l12 12", "M18 6 6 18"],
      chat: ["M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"],
      arrow: ["M5 12h14", "M13 6l6 6-6 6"],
      doc: ["M14 3H6v18h12V7Z", "M14 3v4h4"],
      port: ["M5 7h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z", "M7 12h.01", "M11 12h.01"],
      plus: ["M12 5v14", "M5 12h14"],
      minus: ["M5 12h14"],
      retry: ["M20 11a8 8 0 1 0-2.3 5.7", "M20 5v6h-6"]
    };
    function icon(doc, name) {
      const node = svg(doc, "svg", { class: "evo-docs-ico", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" });
      for (const d of ICONS[name] || ICONS.doc) node.append(svg(doc, "path", { d }));
      return node;
    }

    /* The single href allowlist: "/path" (never "//host" or "/\host"), or an absolute http(s) URL. javascript:, data:,
       vbscript:, protocol-relative and control-character values all return null. */
    function safeHref(value) {
      if (typeof value !== "string") return null;
      const href = value.trim();
      if (!href || /[\u0000-\u001f\u007f\s]/.test(href)) return null;
      if (href[0] === "/") return /^\/[/\\]/.test(href) ? null : href;
      if (!/^https?:\/\//i.test(href)) return null;
      try {
        const url = new URL(href);
        return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
      } catch { return null; }
    }

    // One instance per host: mounting again tears the old one down; a stale destroy() never removes a newer mount.
    function claim(host) {
      instances.get(host)?.destroy();
      const inst = { alive: true, cleanups: [], element: null };
      inst.on = (target, type, fn, opts) => { target.addEventListener(type, fn, opts); inst.cleanups.push(() => target.removeEventListener(type, fn, opts)); };
      inst.destroy = () => {
        if (!inst.alive) return;
        inst.alive = false;
        for (const fn of inst.cleanups.splice(0)) { try { fn(); } catch {} }
        inst.element?.remove();
        if (instances.get(host) === inst) instances.delete(host);
      };
      instances.set(host, inst);
      return inst;
    }

    const toneOf = value => {
      const text = str(value).toLowerCase();
      if (/^(positive|verified|fresh|ok|ready|healthy)$/.test(text)) return "positive";
      if (/^(caution|review|review-due|stale|warning|draft)$/.test(text)) return "caution";
      if (/^(negative|error|failed|down|broken)$/.test(text)) return "negative";
      return "off";
    };
    const STATUS_WORDS = { positive: "Verified", caution: "Review due", negative: "Broken", off: "Not verified" };
    const headingTag = level => "h" + Math.min(6, Math.max(2, Number(level) || 3));

    function actionKey(doc, action, index, onAction) {
      const label = str(action?.label).trim();
      if (!label) return null;
      const href = safeHref(action.href);
      const cls = "evo-key evo-key--sm" + (index === 0 && action.primary !== false ? "" : " evo-key--ghost");
      if (href) {
        const external = /^https?:/i.test(href);
        return make(doc, "a", { class: cls, href, target: external ? "_blank" : null, rel: external ? "noopener noreferrer" : null }, icon(doc, external ? "ext" : "arrow"), label);
      }
      if (typeof onAction !== "function" && typeof action.onClick !== "function") return null;
      const button = make(doc, "button", { type: "button", class: cls }, icon(doc, "arrow"), label);
      button.addEventListener("click", event => {
        if (typeof action.onClick === "function") action.onClick(event);
        else onAction(action, event);
      });
      return button;
    }

    /* ---------- DocSummaryStrip: Purpose | Facts | Freshness | Actions ---------- */
    function docSummaryStrip(host, data = {}) {
      if (!isEl(host)) return null;
      const doc = docOf(host);
      const inst = claim(host);
      let opts = { ...data };
      const root = make(doc, "section", { class: "evo-doc-summary" });
      inst.element = root;
      host.append(root);
      function render() {
        const L = { purpose: "Purpose", facts: "Facts", freshness: "Freshness", actions: "Actions", ...(opts.labels || {}) };
        const H = headingTag(opts.headingLevel);
        root.setAttribute("aria-label", str(opts.ariaLabel || "At a glance"));
        const cell = (label, key, ...kids) => make(doc, "div", { class: "evo-doc-summary__cell", "data-cell": key }, make(doc, H, { class: "evo-doc-summary__label", text: label }), ...kids);
        const facts = list(opts.facts).map(item => Array.isArray(item) ? { value: item[0], label: item[1] } : item).filter(item => item && (str(item.value) || str(item.label)));
        const factList = make(doc, "ul", { class: "evo-doc-summary__facts" },
          facts.length ? facts.map(item => make(doc, "li", {}, make(doc, "span", { class: "evo-docs-mono", text: str(item.value) || "—" }), make(doc, "span", { text: str(item.label) })))
            : make(doc, "li", {}, make(doc, "span", { text: str(opts.emptyFacts || "None listed") })));
        const fresh = opts.freshness || {};
        const tone = toneOf(fresh.tone || fresh.status);
        const freshLabel = str(fresh.label) || STATUS_WORDS[tone];
        const acts = list(opts.actions).map((action, index) => actionKey(doc, action, index, opts.onAction)).filter(Boolean);
        const grid = make(doc, "div", { class: "evo-doc-summary__grid" },
          cell(L.purpose, "purpose", make(doc, "p", { class: "evo-doc-summary__text", text: str(opts.purpose) || "—" })),
          cell(L.facts, "facts", factList),
          cell(L.freshness, "freshness",
            make(doc, "span", { class: "evo-doc-summary__fresh" }, make(doc, "i", { class: "evo-led evo-led--" + tone, "aria-hidden": "true" }), make(doc, "span", { text: freshLabel })),
            str(fresh.detail) ? make(doc, "span", { class: "evo-doc-summary__sub", text: str(fresh.detail) }) : null),
          cell(L.actions, "actions", acts.length ? make(doc, "div", { class: "evo-doc-summary__acts" }, acts) : make(doc, "p", { class: "evo-doc-summary__text", text: "—" })));
        root.replaceChildren(grid);
      }
      render();
      return {
        element: root,
        update(next = {}) { if (!inst.alive) return; opts = { ...opts, ...next }; render(); },
        destroy: inst.destroy
      };
    }

    /* ---------- DepthToggle: a segmented role="tablist" with a quiet caption ---------- */
    const DEFAULT_DEPTHS = [
      { id: "overview", label: "Overview", hint: "Plain English. No tickets or logs." },
      { id: "tasks", label: "Tasks", hint: "Go, Do, Verify for common jobs." },
      { id: "reference", label: "Reference & Agents", hint: "Exact names, paths and rules." }
    ];
    function depthToggle(host, options = {}) {
      if (!isEl(host)) return null;
      const doc = docOf(host);
      const inst = claim(host);
      let opts = { ...options };
      let value = null;
      const root = make(doc, "div", { class: "evo-depth" });
      const bar = make(doc, "div", { class: "evo-depth__bar", role: "tablist" });
      const hint = make(doc, "span", { class: "evo-depth__hint", "aria-live": "polite" });
      root.append(bar, hint);
      inst.element = root;
      host.append(root);
      const items = () => {
        const given = list(opts.items).filter(item => item && str(item.id));
        return given.length ? given : DEFAULT_DEPTHS;
      };
      const panelOf = item => isEl(item.panel) ? item.panel : (typeof item.panel === "string" && item.panel ? doc.getElementById(item.panel.replace(/^#/, "")) : null);
      function render() {
        const all = items();
        if (!all.some(item => str(item.id) === value)) value = all.some(item => str(item.id) === str(opts.value)) ? str(opts.value) : str(all[0].id);
        root.toggleAttribute("data-sticky", Boolean(opts.sticky));
        bar.setAttribute("aria-label", str(opts.label || "Depth"));
        bar.replaceChildren(...all.map(item => {
          const id = str(item.id);
          const tab = make(doc, "button", { type: "button", class: "evo-depth__btn", role: "tab", "data-depth": id, id: uid("depth-tab"), text: str(item.label || id) });
          const panel = panelOf(item);
          if (panel) {
            if (!panel.id) panel.id = uid("depth-panel");
            tab.setAttribute("aria-controls", panel.id);
            panel.classList.add("evo-depth__panel");
            panel.setAttribute("role", "tabpanel");
            panel.setAttribute("aria-labelledby", tab.id);
          }
          return tab;
        }));
        sync(false);
      }
      function sync(announce) {
        const all = items();
        for (const tab of bar.children) {
          const on = tab.getAttribute("data-depth") === value;
          tab.setAttribute("aria-selected", String(on));
          tab.tabIndex = on ? 0 : -1;
        }
        for (const item of all) { const panel = panelOf(item); if (panel) panel.hidden = str(item.id) !== value; }
        const current = all.find(item => str(item.id) === value);
        hint.textContent = str(current?.hint ?? opts.caption ?? "");
        hint.hidden = !hint.textContent;
        if (announce) {
          fire(root, "evo:depth", { value });
          if (typeof opts.onChange === "function") opts.onChange(value);
        }
      }
      function set(id, { focus = false } = {}) {
        const next = str(id);
        if (!items().some(item => str(item.id) === next)) return false;
        const changed = next !== value;
        value = next;
        sync(changed);
        if (focus) [...bar.children].find(tab => tab.getAttribute("data-depth") === value)?.focus();
        return true;
      }
      inst.on(bar, "click", event => { const tab = event.target.closest?.(".evo-depth__btn"); if (tab) set(tab.getAttribute("data-depth")); });
      // A sticky bar paints its ground only once it is pinned, so it never cuts a box out of the atmosphere at rest.
      let stuckWatch = null;
      function watchStuck() {
        stuckWatch?.disconnect();
        stuckWatch = null;
        root.removeAttribute("data-stuck");
        const View = winOf(host);
        if (!opts.sticky || typeof View.IntersectionObserver !== "function") return;
        const top = parseFloat(View.getComputedStyle(root).top) || 0;
        const sentinel = make(doc, "span", { "aria-hidden": "true", "data-depth-sentinel": "" });
        root.before(sentinel);
        stuckWatch = new View.IntersectionObserver(([entry]) => root.toggleAttribute("data-stuck", !entry.isIntersecting && entry.boundingClientRect.top < top + 1), { rootMargin: "-" + Math.round(top + 1) + "px 0px 0px 0px" });
        stuckWatch.observe(sentinel);
        inst.cleanups.push(() => sentinel.remove());
      }
      inst.cleanups.push(() => stuckWatch?.disconnect());
      inst.on(bar, "keydown", event => {
        const tabs = [...bar.children];
        const at = tabs.findIndex(tab => tab.getAttribute("data-depth") === value);
        const nextIndex = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[event.key];
        if (nextIndex === undefined) return;
        event.preventDefault();
        const target = tabs[(nextIndex + tabs.length) % tabs.length];
        set(target.getAttribute("data-depth"), { focus: true });
      });
      render();
      watchStuck();
      return {
        element: root,
        value: () => value,
        set,
        update(next = {}) { if (!inst.alive) return; const sticky = Boolean(opts.sticky); opts = { ...opts, ...next }; if (next.value !== undefined) value = str(next.value); render(); if (sticky !== Boolean(opts.sticky)) watchStuck(); },
        destroy: inst.destroy
      };
    }

    /* ---------- ArchDiagram ----------
       One column per group. Rows follow neighbour barycentres (kept only when they cut crossings and bends), so edges run
       straight where they can. Each gap between columns is a channel sized to the labels it carries (up to 26 characters);
       edges leave and enter through spread ports, share vertical tracks without overlapping, cross intermediate columns only
       through the row gutters, and bend with rounded corners. Every label sits on a pill of the canvas colour, so a wire never
       strikes through it, and no label ever overlaps a node. */
    const NODE_H = 64, ROW_STEP = 110, TOP = 20, FIRST = 72, PAD = 20, CHAR_W = 6.95, LABEL_MAX = 26, TRACK = 8, RADIUS = 8;
    const LINE_MAX = 18, LINE_H = 14, MIN_GAP = 88, MAX_GAP = Math.ceil(LINE_MAX * CHAR_W + 32);
    const clip = (text, max) => text.length > max ? text.slice(0, max - 1) + "…" : text;
    // Clips on a word boundary when one is close, so a long label reads "read-only /api/brain/page…", never "andoffs, notes".
    const clipWords = (text, max) => {
      if (text.length <= max) return text;
      let cut = text.slice(0, max - 1);
      const space = cut.lastIndexOf(" ");
      if (space >= max * 0.55) cut = cut.slice(0, space);
      return cut.replace(/[\s,;:·/-]+$/, "") + "…";
    };
    const labelWidth = text => Math.ceil(text.length * CHAR_W) + 12;
    // A label takes one line when it fits the channel, else two lines split at the word nearest the middle; only text longer
    // than both lines ends in an ellipsis (with the full words in a tooltip).
    function labelLines(text, perLine) {
      if (text.length <= perLine) return [text];
      const words = text.split(/\s+/);
      let best = null;
      for (let i = 1; i < words.length; i++) {
        const a = words.slice(0, i).join(" "), b = words.slice(i).join(" ");
        if (a.length <= perLine && b.length <= perLine && (!best || Math.abs(a.length - b.length) < Math.abs(best[0].length - best[1].length))) best = [a, b];
      }
      if (best) return best;
      let first = "";
      for (const word of words) { const next = first ? first + " " + word : word; if (next.length > perLine) break; first = next; }
      if (!first) return [clipWords(text, perLine)];
      return [first, clipWords(text.slice(first.length).trim(), perLine)];
    }
    function factsOf(value) {
      if (Array.isArray(value)) return value.map(item => Array.isArray(item) ? { label: item[0], value: item[1] } : item).filter(item => item && str(item.label));
      if (value && typeof value === "object") return Object.entries(value).map(([label, entry]) => ({ label, value: entry }));
      return [];
    }
    function roundedPath(input) {
      const points = [];
      for (const point of input) {
        const last = points.at(-1);
        if (last && last[0] === point[0] && last[1] === point[1]) continue;
        const prev = points.at(-2);
        if (prev && last && ((prev[0] === last[0] && last[0] === point[0]) || (prev[1] === last[1] && last[1] === point[1]))) points.pop();
        points.push(point);
      }
      let d = "M" + points[0][0] + " " + points[0][1];
      for (let i = 1; i < points.length - 1; i++) {
        const [px, py] = points[i - 1], [x, y] = points[i], [nx, ny] = points[i + 1];
        const r = Math.min(RADIUS, Math.hypot(x - px, y - py) / 2, Math.hypot(nx - x, ny - y) / 2);
        if (r < 1) { d += " L" + x + " " + y; continue; }
        const ux = Math.sign(x - px), uy = Math.sign(y - py), vx = Math.sign(nx - x), vy = Math.sign(ny - y);
        d += " L" + (x - ux * r) + " " + (y - uy * r) + " Q" + x + " " + y + " " + (x + vx * r) + " " + (y + vy * r);
      }
      const end = points.at(-1);
      return d + " L" + end[0] + " " + end[1];
    }
    function layoutLevel(level) {
      const groups = list(level.groups).filter(group => group && str(group.id));
      const nodes = list(level.nodes).filter(node => node && str(node.id));
      const known = new Set(groups.map(group => str(group.id)));
      for (const node of nodes) if (!known.has(str(node.group))) { known.add(str(node.group)); groups.push({ id: str(node.group), label: str(node.group) || "Other" }); }
      const ids = new Set(nodes.map(node => str(node.id)));
      const edges = list(level.edges).filter(edge => edge && ids.has(str(edge.from)) && ids.has(str(edge.to)));
      const declared = groups.map(group => nodes.filter(node => str(node.group) === str(group.id)).map(node => str(node.id)));
      const col = new Map();
      declared.forEach((members, c) => members.forEach(id => col.set(id, c)));
      const links = edges.map(edge => [str(edge.from), str(edge.to)]).filter(([a, b]) => a !== b);
      const nbrs = new Map([...ids].map(id => [id, []]));
      for (const [a, b] of links) { nbrs.get(a).push(b); nbrs.get(b).push(a); }
      const rowsTotal = Math.max(1, ...declared.map(members => members.length));

      // Rows: the fullest column packs 0..n-1; shorter columns sit level with their neighbours where the column allows.
      // Order comes from barycentre sweeps, then greedy neighbour swaps that lower crossings and edge length together.
      const columns = declared.map(members => [...members]);
      const row = new Map(declared.flatMap(members => members.map((id, i) => [id, i])));
      const bary = id => {
        let sum = 0, weight = 0;
        for (const other of nbrs.get(id)) {
          // Same-column partners pull at half weight, so a chain inside one group stays together.
          const span = Math.abs(col.get(other) - col.get(id)), w = span ? 1 / span : 0.5;
          sum += row.get(other) * w; weight += w;
        }
        return weight ? sum / weight : null;
      };
      const assign = () => {
        for (const c of [...columns.keys()].sort((p, q) => columns[q].length - columns[p].length || p - q)) {
          let prev = -1;
          columns[c].forEach((id, i) => {
            const want = Math.round(bary(id) ?? i);
            const r = Math.min(rowsTotal - columns[c].length + i, Math.max(prev + 1, want));
            row.set(id, r); prev = r;
          });
        }
      };
      const cost = () => {
        let total = 0;
        for (let i = 0; i < links.length; i++) {
          const [a, b] = links[i], ca = col.get(a), cb = col.get(b), span = Math.abs(row.get(a) - row.get(b));
          total += ca === cb ? (span - 1) * 3 : span;
          if (ca === cb) continue;
          for (let j = i + 1; j < links.length; j++) {
            const [c, d] = links[j];
            if (Math.min(ca, cb) !== Math.min(col.get(c), col.get(d)) || Math.max(ca, cb) !== Math.max(col.get(c), col.get(d))) continue;
            const [ra, rb] = ca < cb ? [row.get(a), row.get(b)] : [row.get(b), row.get(a)];
            const [rc, rd] = col.get(c) < col.get(d) ? [row.get(c), row.get(d)] : [row.get(d), row.get(c)];
            if ((ra - rc) * (rb - rd) < 0) total += 10;
          }
        }
        return total;
      };
      const snapshot = () => columns.map(members => [...members]);
      assign();
      let bestOrder = snapshot(), bestCost = cost();
      for (let pass = 0; pass < 6; pass++) {
        for (const c of pass % 2 ? [...columns.keys()].reverse() : [...columns.keys()]) {
          columns[c] = columns[c].map((id, i) => ({ id, i, key: bary(id) ?? row.get(id) })).sort((p, q) => p.key - q.key || p.i - q.i).map(item => item.id);
          columns[c].forEach((id, i) => row.set(id, i));
        }
        assign();
        const value = cost();
        if (value < bestCost) { bestCost = value; bestOrder = snapshot(); }
      }
      bestOrder.forEach((members, c) => { columns[c] = members; });
      assign();
      for (let round = 0, improved = true; improved && round < 8; round++) {
        improved = false;
        for (const members of columns) for (let i = 0; i + 1 < members.length; i++) {
          [members[i], members[i + 1]] = [members[i + 1], members[i]];
          assign();
          const value = cost();
          if (value < bestCost) { bestCost = value; improved = true; }
          else { [members[i], members[i + 1]] = [members[i + 1], members[i]]; assign(); }
        }
      }

      const longest = Math.max(0, ...nodes.map(node => str(node.label || node.title || node.id).length));
      const nodeW = groups.length <= 3 ? 220 : Math.max(184, Math.min(220, Math.ceil(longest * 7.4) + 44));
      const yOf = id => FIRST + row.get(id) * ROW_STEP;
      const routes = edges.map((edge, index) => {
        const a = str(edge.from), b = str(edge.to), ca = col.get(a), cb = col.get(b), ra = row.get(a), rb = row.get(b);
        let kind;
        if (a === b) kind = "loop";
        else if (ca === cb) {
          const lo = Math.min(ra, rb), hi = Math.max(ra, rb);
          kind = columns[ca].some(id => row.get(id) > lo && row.get(id) < hi) ? "side" : "vertical";
        } else kind = cb > ca ? "forward" : "backward";
        const sideFor = { vertical: rb > ra ? ["bottom", "top"] : ["top", "bottom"], forward: ["right", "left"], backward: ["left", "right"],
          side: ca === groups.length - 1 && ca > 0 ? ["left", "left"] : ["right", "right"], loop: ["right", "right"] }[kind];
        return { edge, index, a, b, ca, cb, kind, sideA: sideFor[0], sideB: sideFor[1], offA: 0, offB: 0 };
      });
      // Ports: edges sharing a node side spread out, ordered by where the other end sits, so fan-outs never overlap.
      const ports = new Map();
      const port = (id, side, route, end, other) => { const key = id + "\0" + side; if (!ports.has(key)) ports.set(key, []); ports.get(key).push({ route, end, other, side }); };
      for (const r of routes) if (r.kind !== "loop") { port(r.a, r.sideA, r, "A", r.b); port(r.b, r.sideB, r, "B", r.a); }
      for (const items of ports.values()) {
        const across = items[0].side === "top" || items[0].side === "bottom";
        items.sort((p, q) => across ? p.route.index - q.route.index : row.get(p.other) - row.get(q.other) || col.get(p.other) - col.get(q.other) || p.route.index - q.route.index);
        const n = items.length, step = n > 1 ? Math.min(across ? 24 : 12, (across ? nodeW * 0.5 : NODE_H - 24) / (n - 1)) : 0;
        items.forEach((item, i) => { item.route["off" + item.end] = Math.round((i - (n - 1) / 2) * step); });
      }
      // Gutters between rows carry edges across intermediate columns; each extra use moves 6px off the centre line.
      const gutterUse = new Map();
      const gutterY = k => FIRST + k * ROW_STEP - (ROW_STEP - NODE_H) / 2;
      const blocked = (from, to, y) => {
        for (let c = from; c <= to; c++) if (columns[c].some(id => y > yOf(id) - 8 && y < yOf(id) + NODE_H + 8)) return true;
        return false;
      };
      const segments = [];
      for (const r of routes) {
        r.yA = yOf(r.a) + NODE_H / 2 + r.offA;
        r.yB = yOf(r.b) + NODE_H / 2 + r.offB;
        if (r.kind !== "forward" && r.kind !== "backward") continue;
        const near = r.kind === "forward" ? r.ca : r.ca - 1, far = r.kind === "forward" ? r.cb - 1 : r.cb;
        const between = [Math.min(r.ca, r.cb) + 1, Math.max(r.ca, r.cb) - 1];
        if (Math.abs(r.yA - r.yB) < 2 && !blocked(between[0], between[1], r.yA)) { r.yB = r.yA; r.straight = true; r.labelChannel = near; continue; }
        r.labelChannel = near;
        if (Math.abs(r.cb - r.ca) === 1) { segments.push({ channel: near, lo: Math.min(r.yA, r.yB), hi: Math.max(r.yA, r.yB), route: r, part: "near" }); continue; }
        let best = 1, bestCost = Infinity;
        for (let k = 1; k <= rowsTotal; k++) {
          const g = gutterY(k), cost = Math.abs(g - r.yA) + Math.abs(g - r.yB) + 48 * (gutterUse.get(k) || 0);
          if (cost < bestCost) { bestCost = cost; best = k; }
        }
        const use = gutterUse.get(best) || 0;
        gutterUse.set(best, use + 1);
        r.gutter = gutterY(best) + (use ? (use % 2 ? -6 : 6) * Math.ceil(use / 2) : 0);
        segments.push({ channel: near, lo: Math.min(r.yA, r.gutter), hi: Math.max(r.yA, r.gutter), route: r, part: "near" });
        segments.push({ channel: far, lo: Math.min(r.gutter, r.yB), hi: Math.max(r.gutter, r.yB), route: r, part: "far" });
      }
      // Tracks: interval colouring per channel, so vertical runs that never meet share the centre line.
      const tracks = groups.map(() => []);
      for (const seg of segments.sort((p, q) => p.lo - q.lo || p.hi - q.hi)) {
        const lanes = tracks[seg.channel] ??= [];
        let t = lanes.findIndex(end => end < seg.lo - 6);
        if (t < 0) { t = lanes.length; lanes.push(seg.hi); } else lanes[t] = seg.hi;
        seg.route["track" + (seg.part === "near" ? "Near" : "Far")] = t;
      }
      const sideLanes = new Map();
      for (const r of routes.filter(item => item.kind === "side")) {
        const key = r.ca + r.sideA;
        r.lane = sideLanes.get(key) || 0;
        sideLanes.set(key, r.lane + 1);
        r.labelChannel = r.sideA === "right" ? r.ca : r.ca - 1;
      }
      // Channel widths fit the longest label they carry and every track they hold.
      const need = groups.map(() => 0);
      for (const r of routes) {
        const text = str(r.edge.label);
        if (!text || r.labelChannel === undefined || r.labelChannel < 0 || r.labelChannel >= groups.length - 1) continue;
        need[r.labelChannel] = Math.max(need[r.labelChannel], Math.max(...labelLines(text, LINE_MAX).map(labelWidth)) + 16);
      }
      const gaps = groups.map((_, c) => Math.max(Math.min(Math.max(need[c], MIN_GAP), MAX_GAP), (tracks[c]?.length || 0) * TRACK + 40));
      const colX = [];
      groups.forEach((_, c) => { colX[c] = c ? colX[c - 1] + nodeW + gaps[c - 1] : TOP + PAD; });
      const placed = new Map();
      groups.forEach((group, gi) => columns[gi].forEach(id => {
        const node = nodes.find(item => str(item.id) === id);
        const x = Number.isFinite(node.x) ? node.x : colX[gi], y = Number.isFinite(node.y) ? node.y : yOf(id);
        placed.set(id, { node, x, y, r: x + nodeW, b: y + NODE_H, cx: x + nodeW / 2, cy: y + NODE_H / 2, gi });
      }));
      const groupBottom = FIRST + (rowsTotal - 1) * ROW_STEP + NODE_H + 28;
      const maxB = Math.max(groupBottom, ...[...placed.values()].map(p => p.b + 28));
      const width = Math.max(colX[groups.length - 1] + nodeW + PAD + TOP, ...[...placed.values()].map(p => p.r + PAD + TOP));
      const channelX = c => {
        const left = colX[c] + nodeW, right = colX[c + 1] ?? left + MIN_GAP;
        return { left, right, center: Math.round((left + right) / 2) };
      };
      const trackX = (c, t) => { const lanes = tracks[c]?.length || 1; return Math.round(channelX(c).center + (t - (lanes - 1) / 2) * TRACK); };
      // Labels: placed after the routes, nudged off each other and never onto a node box.
      const boxes = [...placed.values()].map(p => ({ l: p.x - 4, r: p.r + 4, t: p.y - 4, b: p.b + 4 }));
      const placedLabels = [];
      const fits = (l, r, t, b) => !boxes.some(box => l < box.r && r > box.l && t < box.b && b > box.t) && !placedLabels.some(box => l < box.r + 4 && r > box.l - 4 && t < box.b + 2 && b > box.t - 2);
      const placeLabel = (text, x, y, anchor, room) => {
        const perLine = Math.max(4, Math.min(LABEL_MAX, Math.floor((room - 12) / CHAR_W)));
        const lines = labelLines(text, perLine), w = Math.max(...lines.map(labelWidth)), h = lines.length * LINE_H + 2;
        const left = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
        // y is the baseline of the last line, so a two-line label grows upward and never covers its own wire.
        let ly = y;
        for (let step = 0; step < 12; step++) {
          const candidate = y + (step % 2 ? 1 : -1) * Math.ceil(step / 2) * (LINE_H + 4);
          if (fits(left, left + w, candidate - h + 4, candidate + 4)) { ly = candidate; break; }
        }
        placedLabels.push({ l: left, r: left + w, t: ly - h + 4, b: ly + 4 });
        return { lines, full: text, clipped: lines.join(" ") !== text, x: Math.round(x + (anchor === "start" ? 6 : anchor === "end" ? -6 : 0)),
          y: Math.round(ly - (lines.length - 1) * LINE_H), anchor, bx: Math.round(left), by: Math.round(ly - h + 4), bw: w, bh: h };
      };
      const out = routes.map(r => {
        const A = placed.get(r.a), B = placed.get(r.b);
        let points, label = null;
        const text = str(r.edge.label);
        if (r.kind === "loop") {
          points = [[A.r, A.cy - 10], [A.r + 14, A.cy - 10], [A.r + 14, A.cy + 10], [A.r + 2, A.cy + 10]];
          if (text) label = placeLabel(text, A.r + 18, A.cy + 4, "start", channelX(A.gi).right - A.r - 18);
        } else if (r.kind === "vertical") {
          const down = B.y > A.y, xA = Math.round(A.cx + r.offA), xB = Math.round(B.cx + r.offB);
          const y1 = down ? A.b : A.y, y2 = down ? B.y - 2 : B.b + 2, mid = Math.round((y1 + y2) / 2);
          points = Math.abs(xA - xB) < 2 ? [[xA, y1], [xA, y2]] : [[xA, y1], [xA, mid], [xB, mid], [xB, y2]];
          if (text) label = placeLabel(text, Math.max(xA, xB) + 2, mid + 4, "start", A.r + PAD - Math.max(xA, xB) - 6);
        } else if (r.kind === "side") {
          const right = r.sideA === "right", lx = right ? A.r + 8 + r.lane * 5 : A.x - 8 - r.lane * 5;
          points = [[right ? A.r : A.x, r.yA], [lx, r.yA], [lx, r.yB], [right ? B.r + 2 : B.x - 2, r.yB]];
          if (text) {
            const ch = channelX(right ? r.ca : r.ca - 1);
            label = placeLabel(text, ch.center, Math.round((r.yA + r.yB) / 2) + 4, "middle", ch.right - ch.left - 8);
          }
        } else {
          const fwd = r.kind === "forward", start = fwd ? A.r : A.x, end = fwd ? B.x - 2 : B.r + 2;
          if (r.straight) points = [[start, r.yA], [end, r.yA]];
          else if (r.gutter === undefined) { const tx = trackX(r.labelChannel, r.trackNear); points = [[start, r.yA], [tx, r.yA], [tx, r.yB], [end, r.yB]]; }
          else {
            const t1 = trackX(fwd ? r.ca : r.ca - 1, r.trackNear), t2 = trackX(fwd ? r.cb - 1 : r.cb, r.trackFar);
            points = [[start, r.yA], [t1, r.yA], [t1, r.gutter], [t2, r.gutter], [t2, r.yB], [end, r.yB]];
          }
          if (text) {
            const ch = channelX(r.labelChannel);
            label = placeLabel(text, ch.center, Math.round(r.yA) - 7, "middle", ch.right - ch.left - 8);
          }
        }
        points = points.map(([x, y]) => [Math.round(x), Math.round(y)]);
        const kind = r.edge.kind === "flow" || r.edge.kind === "fail" ? r.edge.kind : "wire";
        return { from: r.a, to: r.b, kind, d: roundedPath(points), label };
      });
      return { groups, nodes, edges, placed, routes: out, nodeW, width, height: maxB + TOP, groupH: maxB - TOP,
        groupBoxes: groups.map((group, gi) => ({ group, x: colX[gi] - PAD, width: nodeW + PAD * 2 })) };
    }
    function archDiagram(host, options = {}) {
      if (!isEl(host)) return null;
      const doc = docOf(host);
      const inst = claim(host);
      let opts = { ...options };
      const ids = { arrow: uid("dia-ah"), wire: uid("dia-an"), title: uid("dia-title") };
      let levelIndex = 0, zoom = 1, fitAll = false, flow = opts.flow !== false, failures = Boolean(opts.failures), inspected = null, inspectTrigger = null, focusId = null, layout = null;
      const root = make(doc, "figure", { class: "evo-diagram" });
      const frame = make(doc, "div", { class: "evo-diagram__frame" });
      const head = make(doc, "div", { class: "evo-diagram__head" });
      const title = make(doc, "p", { class: "evo-diagram__title", id: ids.title });
      const levelsBar = make(doc, "div", { class: "evo-diagram__levels", role: "tablist", "aria-label": "Diagram level" });
      const toggle = (label, pressed, extra = {}) => make(doc, "button", { type: "button", class: "evo-diagram__tog", "aria-pressed": String(pressed), ...extra }, make(doc, "span", { class: "evo-diagram__sw", "aria-hidden": "true" }), label);
      const flowKey = toggle("Show data flow", flow, { "data-flow": "" });
      const failKey = toggle("Show failure paths", failures, { "data-fail": "" });
      const zoomOut = make(doc, "button", { type: "button", class: "evo-diagram__tog", "aria-label": "Zoom out", "data-zoom": "out" }, icon(doc, "minus"));
      const zoomIn = make(doc, "button", { type: "button", class: "evo-diagram__tog", "aria-label": "Zoom in", "data-zoom": "in" }, icon(doc, "plus"));
      const fit = make(doc, "button", { type: "button", class: "evo-diagram__tog", "data-zoom": "fit", text: "Fit" });
      const reset = make(doc, "button", { type: "button", class: "evo-diagram__tog", "data-zoom": "reset", text: "Reset" });
      head.append(title, levelsBar, flowKey, failKey, make(doc, "span", { class: "evo-diagram__zoom" }, zoomOut, zoomIn, fit, reset));
      const canvas = make(doc, "div", { class: "evo-diagram__canvas" });
      const art = svg(doc, "svg", { class: "evo-diagram__svg", role: "group", "aria-labelledby": ids.title });
      const stack = make(doc, "ul", { class: "evo-diagram__stack", "aria-label": "Services by group" });
      const inspector = make(doc, "aside", { class: "evo-diagram__inspector", "aria-live": "polite", hidden: true });
      canvas.append(art, stack, inspector);
      const foot = make(doc, "figcaption", { class: "evo-diagram__foot" });
      frame.append(head, canvas, foot);
      root.append(frame);
      inst.element = root;
      host.append(root);
      diagrams.set(root, null);

      const levels = () => {
        const given = list(opts.levels).filter(Boolean);
        return given.length ? given : [{ id: "l1", label: "L1", title: opts.title, groups: opts.groups, nodes: opts.nodes, edges: opts.edges }];
      };
      const level = () => levels()[Math.min(levelIndex, levels().length - 1)];
      const nodeEls = () => [...art.querySelectorAll(".evo-diagram__node")];
      function drawLevel() {
        const lv = level();
        layout = layoutLevel(lv);
        const { placed, width, height, groupH } = layout;
        title.textContent = str(lv.title || opts.title || "Architecture");
        art.setAttribute("viewBox", "0 0 " + width + " " + height);
        art.dataset.width = String(width);
        art.replaceChildren();
        const defs = svg(doc, "defs");
        for (const [id, cls] of [[ids.arrow, "evo-diagram__head-flow"], [ids.wire, "evo-diagram__head-wire"]]) {
          const marker = svg(doc, "marker", { id, viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" });
          marker.append(svg(doc, "path", { class: cls, d: "M0 0 8 4 0 8Z" }));
          defs.append(marker);
        }
        art.append(defs);
        for (const box of layout.groupBoxes) {
          art.append(svg(doc, "rect", { class: "evo-diagram__group", x: box.x, y: TOP, width: box.width, height: groupH, rx: 12 }));
          const chip = svg(doc, "g", { class: "evo-diagram__chip" });
          const label = clip(str(box.group.label || box.group.id), Math.floor((box.width - 44) / 7.4));
          chip.append(svg(doc, "rect", { x: box.x + 12, y: TOP + 12, width: Math.round(label.length * 7.4 + 20), height: 22, rx: 6 }));
          const text = svg(doc, "text", { x: box.x + 22, y: TOP + 27 });
          text.textContent = label;
          chip.append(text);
          art.append(chip);
        }
        // Quiet wires first, the failure guards over them, the live data path on top; labels above every wire; nodes last.
        const rank = { wire: 0, fail: 1, flow: 2 };
        const drawn = [...layout.routes].sort((p, q) => rank[p.kind] - rank[q.kind]);
        for (const route of drawn) {
          art.append(svg(doc, "path", { class: "evo-diagram__" + route.kind, d: route.d, "marker-end": route.kind === "fail" ? null : "url(#" + (route.kind === "flow" ? ids.arrow : ids.wire) + ")", "data-from": route.from, "data-to": route.to }));
        }
        for (const route of drawn) {
          const label = route.label;
          if (!label) continue;
          const g = svg(doc, "g", { class: "evo-diagram__label" + (route.kind === "fail" ? " evo-diagram__fail-label" : route.kind === "flow" ? " is-flow" : "") });
          if (label.clipped) { const tip = svg(doc, "title"); tip.textContent = label.full; g.append(tip); }
          g.append(svg(doc, "rect", { class: "evo-diagram__label-bg", x: label.bx, y: label.by, width: label.bw, height: label.bh, rx: 4 }));
          const text = svg(doc, "text", { class: route.kind === "fail" ? null : "evo-diagram__wire-label", x: label.x, y: label.y, "text-anchor": label.anchor });
          label.lines.forEach((line, i) => { const span = svg(doc, "tspan", { x: label.x, dy: i ? LINE_H : null }); span.textContent = line; text.append(span); });
          g.append(text);
          art.append(g);
        }
        const titleMax = Math.floor((layout.nodeW - 44) / 7.4), metaMax = Math.floor((layout.nodeW - 28) / 7.2);
        for (const [id, p] of placed) {
          const node = p.node;
          const label = str(node.label || node.title || id), meta = str(node.meta);
          const g = svg(doc, "g", { class: "evo-diagram__node" + (node.path ? " is-path" : ""), "data-node": id, role: "button", tabindex: -1,
            "aria-label": [label, str(node.kind), meta].filter(Boolean).join(", ") });
          const tip = svg(doc, "title");
          tip.textContent = [label, meta].filter(Boolean).join(" · ");
          g.append(tip, svg(doc, "rect", { x: p.x, y: p.y, width: layout.nodeW, height: NODE_H, rx: 10 }),
            svg(doc, "circle", { class: "evo-diagram__node-led", "data-status": toneOf(node.status || "positive"), cx: p.x + layout.nodeW - 16, cy: p.y + 18, r: 3.5 }));
          const t = svg(doc, "text", { class: "evo-diagram__node-title", x: p.x + 14, y: p.y + 26 });
          t.textContent = clip(label, titleMax);
          const m = svg(doc, "text", { class: "evo-diagram__node-meta", x: p.x + 14, y: p.y + 46 });
          m.textContent = clip(meta, metaMax);
          g.append(t, m);
          art.append(g);
        }
        stack.replaceChildren(...layout.groups.map(group => make(doc, "li", {},
          make(doc, "span", { class: "evo-diagram__stack-group", text: str(group.label || group.id) }),
          make(doc, "ul", {}, layout.nodes.filter(node => str(node.group) === str(group.id)).map(node => make(doc, "li", {},
            make(doc, "button", { type: "button", class: "evo-diagram__stack-node", "data-node": str(node.id), "data-path": node.path ? "" : null },
              str(node.label || node.title || node.id), make(doc, "span", { class: "evo-docs-mono", text: str(node.port || node.meta) }))))))));
        const ordered = nodeEls();
        if (!ordered.some(g => g.getAttribute("data-node") === focusId)) focusId = ordered[0]?.getAttribute("data-node") ?? null;
        for (const g of ordered) g.setAttribute("tabindex", g.getAttribute("data-node") === focusId ? "0" : "-1");
        const legend = opts.legend || {};
        foot.replaceChildren(...[
          make(doc, "span", {}, make(doc, "i", { "data-kind": "flow" }), str(legend.flow || "Active data path")),
          make(doc, "span", {}, make(doc, "i", { "data-kind": "wire" }), str(legend.wire || "Connection")),
          layout.edges.some(edge => edge.kind === "fail") ? make(doc, "span", {}, make(doc, "i", { "data-kind": "fail" }), str(legend.fail || "Failure guard")) : null
        ].filter(Boolean));
        const all = levels();
        levelsBar.hidden = all.length < 2;
        levelsBar.replaceChildren(...all.map((item, index) => make(doc, "button", { type: "button", class: "evo-diagram__level", role: "tab", "data-level": String(index),
          "aria-selected": String(index === levelIndex), tabindex: index === levelIndex ? "0" : "-1", "aria-label": str(item.title || item.label || "Level " + (index + 1)), text: str(item.label || "L" + (index + 1)) })));
        failKey.hidden = !all.some(item => list(item.edges).some(edge => edge?.kind === "fail"));
        applyToggles();
      }
      function applyToggles() {
        art.classList.toggle("is-quiet", !flow);
        art.classList.toggle("show-fail", failures);
        flowKey.setAttribute("aria-pressed", String(flow));
        failKey.setAttribute("aria-pressed", String(failures));
        art.style.transform = zoom === 1 ? "" : "scale(" + zoom + ")";
        // Readable by default: a wide diagram keeps at least minScale (0.66) of its drawn size and the canvas scrolls; Fit shows
        // it whole. It never grows past 1.15x, so a two-box diagram stays crisp instead of ballooning.
        const natural = Number(art.dataset.width) || 0, minScale = opts.minScale === undefined ? 0.66 : Math.max(0, Number(opts.minScale) || 0);
        art.style.minWidth = fitAll || !minScale || !natural ? "" : Math.round(natural * minScale) + "px";
        art.style.maxWidth = natural ? Math.round(natural * 1.15) + "px" : "";
        fit.setAttribute("aria-pressed", String(fitAll));
      }
      function inspect(id, trigger = null) {
        const p = layout?.placed.get(str(id));
        if (!p) return false;
        const node = p.node;
        inspected = str(id);
        inspectTrigger = trigger;
        for (const g of nodeEls()) g.classList.toggle("is-on", g.getAttribute("data-node") === inspected);
        for (const b of stack.querySelectorAll(".evo-diagram__stack-node")) b.classList.toggle("is-on", b.getAttribute("data-node") === inspected);
        const group = layout.groups.find(item => str(item.id) === str(node.group));
        const close = make(doc, "button", { type: "button", class: "evo-diagram__x", "aria-label": "Close inspector", "data-close": "" }, icon(doc, "x"));
        const status = toneOf(node.status || "positive");
        const facts = [{ label: "Status", value: { positive: "Live", caution: "Needs a check", negative: "Down", off: "Retired" }[status] },
          ...factsOf(node.facts).filter(item => str(item.value).trim() && !/^(null|undefined)$/i.test(str(item.value).trim()))];
        if (facts.length === 1 && str(node.meta)) facts.push({ label: "Detail", value: str(node.meta) });
        const openHref = safeHref(node.href);
        const openLabel = str(opts.openLabel || "Open doc");
        let action = null;
        if (openHref) action = make(doc, "a", { class: "evo-key evo-key--sm", href: openHref }, openLabel, icon(doc, "arrow"));
        else if (typeof opts.onOpen === "function") {
          action = make(doc, "button", { type: "button", class: "evo-key evo-key--sm" }, openLabel, icon(doc, "arrow"));
          action.addEventListener("click", () => opts.onOpen({ ...node }));
        }
        inspector.replaceChildren(...[
          make(doc, "div", { class: "evo-diagram__insp-head" },
            make(doc, "div", {}, make(doc, "span", { class: "evo-diagram__insp-kind", text: [str(node.kind).replace(/^./, c => c.toUpperCase()), str(group?.label)].filter(Boolean).join(" · ") }),
              make(doc, "h3", { class: "evo-diagram__insp-title", text: str(node.label || node.title || id) })), close),
          facts.length ? make(doc, "dl", { class: "evo-diagram__insp-facts" }, facts.flatMap(item => [make(doc, "dt", { text: str(item.label) }), make(doc, "dd", { class: item.label === "Status" ? null : "evo-docs-mono", text: str(item.value) || "—" })])) : null,
          str(node.description) ? make(doc, "p", { class: "evo-diagram__insp-desc", text: str(node.description) }) : null,
          action
        ].filter(Boolean));
        inspector.hidden = false;
        fire(root, "evo:diagram-inspect", { id: inspected, open: true });
        if (typeof opts.onInspect === "function") opts.onInspect({ ...node });
        return true;
      }
      function closeInspector({ focus = true } = {}) {
        if (inspector.hidden) return false;
        inspector.hidden = true;
        inspector.replaceChildren();
        for (const g of nodeEls()) g.classList.remove("is-on");
        for (const b of stack.querySelectorAll(".evo-diagram__stack-node")) b.classList.remove("is-on");
        const back = inspectTrigger;
        fire(root, "evo:diagram-inspect", { id: inspected, open: false });
        inspected = null;
        inspectTrigger = null;
        if (focus && back?.isConnected && back.getClientRects().length) back.focus({ preventScroll: true });
        return true;
      }
      function setLevel(index, { focus = false } = {}) {
        const all = levels();
        const next = typeof index === "number" ? index : all.findIndex(item => str(item.id) === str(index));
        if (next < 0 || next >= all.length) return false;
        closeInspector({ focus: false });
        levelIndex = next;
        drawLevel();
        if (focus) levelsBar.querySelector('[data-level="' + next + '"]')?.focus();
        fire(root, "evo:diagram-level", { level: str(all[next].id), index: next });
        return true;
      }
      function setZoom(value) { zoom = Math.min(2, Math.max(0.6, Math.round(value * 100) / 100)); applyToggles(); return zoom; }
      function moveFocus(from, key) {
        const p0 = layout.placed.get(from);
        if (!p0) return;
        let best = null, score = Infinity;
        for (const [id, p] of layout.placed) {
          if (id === from) continue;
          const dx = p.cx - p0.cx, dy = p.cy - p0.cy;
          const ok = { ArrowRight: dx > 1, ArrowLeft: dx < -1, ArrowDown: dy > 1, ArrowUp: dy < -1 }[key];
          if (!ok) continue;
          const s = key === "ArrowRight" || key === "ArrowLeft" ? Math.abs(dx) + 2 * Math.abs(dy) : Math.abs(dy) + 2 * Math.abs(dx);
          if (s < score) { score = s; best = id; }
        }
        if (!best) return;
        focusId = best;
        for (const g of nodeEls()) g.setAttribute("tabindex", g.getAttribute("data-node") === best ? "0" : "-1");
        art.querySelector('[data-node="' + CSS.escape(best) + '"]')?.focus();
      }
      inst.on(root, "click", event => {
        const target = event.target;
        if (target.closest?.("[data-close]")) { closeInspector(); return; }
        const node = target.closest?.(".evo-diagram__node, .evo-diagram__stack-node");
        if (node) { focusId = node.getAttribute("data-node"); inspect(focusId, node); return; }
        const lv = target.closest?.(".evo-diagram__level");
        if (lv) { setLevel(Number(lv.getAttribute("data-level"))); return; }
        if (target.closest?.("[data-flow]")) { flow = !flow; applyToggles(); return; }
        if (target.closest?.("[data-fail]")) { failures = !failures; applyToggles(); return; }
        const z = target.closest?.("[data-zoom]")?.getAttribute("data-zoom");
        if (z === "in") setZoom(zoom + 0.2);
        else if (z === "out") setZoom(zoom - 0.2);
        else if (z === "fit") { fitAll = !fitAll || zoom !== 1; setZoom(1); canvas.scrollTo?.(0, 0); }
        else if (z === "reset") { flow = opts.flow !== false; failures = Boolean(opts.failures); fitAll = false; closeInspector({ focus: false }); setZoom(1); canvas.scrollTo?.(0, 0); }
      });
      inst.on(root, "keydown", event => {
        const { key, target } = event;
        if (key === "Escape" && !inspector.hidden) { event.preventDefault(); event.stopPropagation(); closeInspector(); return; }
        const node = target.closest?.(".evo-diagram__node");
        if (node) {
          if (key === "Enter" || key === " ") { event.preventDefault(); inspect(node.getAttribute("data-node"), node); return; }
          if (["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(key)) { event.preventDefault(); moveFocus(node.getAttribute("data-node"), key); }
          return;
        }
        const stackNode = target.closest?.(".evo-diagram__stack-node");
        if (stackNode && (key === "ArrowDown" || key === "ArrowUp")) {
          const all = [...stack.querySelectorAll(".evo-diagram__stack-node")];
          const at = all.indexOf(stackNode);
          event.preventDefault();
          all[(at + (key === "ArrowDown" ? 1 : -1) + all.length) % all.length]?.focus();
          return;
        }
        const lv = target.closest?.(".evo-diagram__level");
        if (lv && ["ArrowRight", "ArrowLeft", "Home", "End"].includes(key)) {
          event.preventDefault();
          const count = levels().length;
          const at = Number(lv.getAttribute("data-level"));
          setLevel({ ArrowRight: (at + 1) % count, ArrowLeft: (at - 1 + count) % count, Home: 0, End: count - 1 }[key], { focus: true });
        }
      });
      const initial = levels().findIndex(item => str(item.id) === str(opts.level));
      levelIndex = initial > 0 ? initial : 0;
      drawLevel();
      const handle = {
        element: root,
        setLevel, level: () => str(level().id),
        inspect: id => inspect(id, [...root.querySelectorAll('[data-node="' + CSS.escape(str(id)) + '"]')].find(node => node.getClientRects().length) || null),
        closeInspector, isInspectorOpen: () => !inspector.hidden,
        setFlow(on) { flow = Boolean(on); applyToggles(); }, setFailures(on) { failures = Boolean(on); applyToggles(); },
        zoom: value => value === undefined ? zoom : setZoom(value),
        update(next = {}) { if (!inst.alive) return; closeInspector({ focus: false }); opts = { ...opts, ...next }; if (next.flow !== undefined) flow = next.flow !== false; if (next.failures !== undefined) failures = Boolean(next.failures); drawLevel(); },
        destroy() { diagrams.delete(root); inst.destroy(); }
      };
      diagrams.set(root, handle);
      return handle;
    }

    /* ---------- WorkflowRail: phase chips, step numbers, current-step bar, path filter ---------- */
    const DEFAULT_PATHS = [{ id: "all", label: "All" }, { id: "happy", label: "Happy" }, { id: "recovery", label: "Recovery" }, { id: "rollback", label: "Rollback" }];
    const phaseKey = phase => { const key = str(phase).trim().toLowerCase().split(/\s+/)[0] || "step"; return key === "recovery" ? "recover" : key; };
    function stepNodes(doc, steps, { current = null, numbering = true } = {}) {
      return steps.map((step, index) => {
        const paths = list(step.paths).map(str).filter(Boolean);
        return make(doc, "li", { class: "evo-workflow__step", "data-paths": paths.length ? paths.join(" ") : null, "aria-current": index === current ? "step" : null },
          numbering ? make(doc, "span", { class: "evo-workflow__num", "aria-hidden": "true", text: String(index + 1).padStart(2, "0") }) : make(doc, "span", { class: "evo-workflow__num" }),
          make(doc, "span", { class: "evo-workflow__chip", "data-phase": phaseKey(step.phase), text: str(step.phase) || "Step" }),
          make(doc, "div", { class: "evo-workflow__body" },
            str(step.title) ? make(doc, "strong", { text: str(step.title) }) : null,
            str(step.text) ? make(doc, "p", { text: str(step.text) }) : null,
            str(step.code) ? make(doc, "p", {}, make(doc, "code", { text: str(step.code) })) : null));
      });
    }
    function workflowRail(host, options = {}) {
      if (!isEl(host)) return null;
      const doc = docOf(host);
      const inst = claim(host);
      let opts = { ...options };
      let filter = "all", current = null;
      const root = make(doc, "section", { class: "evo-workflow" });
      inst.element = root;
      host.append(root);
      const steps = () => list(opts.steps).filter(Boolean);
      const paths = () => {
        const given = list(opts.filters).filter(item => item && str(item.id));
        if (given.length) return given.some(item => str(item.id) === "all") ? given : [DEFAULT_PATHS[0], ...given];
        return steps().some(step => list(step.paths).length) ? DEFAULT_PATHS : [];
      };
      function render() {
        const all = steps();
        current = Number.isInteger(opts.current) && opts.current >= 0 && opts.current < all.length ? opts.current : null;
        if (!paths().some(item => str(item.id) === filter)) filter = "all";
        const pathList = paths();
        const filterBar = pathList.length ? make(doc, "div", { class: "evo-workflow__filter", role: "group", "aria-label": str(opts.filterLabel || "Show path") },
          pathList.map(item => make(doc, "button", { type: "button", "data-path": str(item.id), "aria-pressed": String(str(item.id) === filter), text: str(item.label || item.id) }))) : null;
        const titleTag = headingTag(opts.headingLevel);
        const top = str(opts.title) || str(opts.intro) || filterBar
          ? make(doc, "div", { class: "evo-workflow__top" },
            make(doc, "div", {}, str(opts.title) ? make(doc, titleTag, { class: "evo-workflow__title", text: str(opts.title) }) : null, str(opts.intro) ? make(doc, "p", { class: "evo-workflow__intro", text: str(opts.intro) }) : null),
            filterBar) : null;
        root.setAttribute("aria-label", str(opts.title || opts.ariaLabel || "Steps"));
        root.replaceChildren(make(doc, "div", { class: "evo-workflow__frame" }, top,
          make(doc, "ol", { class: "evo-workflow__phase" }, stepNodes(doc, all, { current, numbering: opts.numbering !== false })),
          make(doc, "p", { class: "evo-workflow__empty", hidden: true, text: str(opts.emptyText || "No steps on this path.") })));
        applyFilter(false);
      }
      function applyFilter(announce) {
        let shown = 0;
        for (const row of root.querySelectorAll(".evo-workflow__step")) {
          const own = (row.getAttribute("data-paths") || "").split(" ").filter(Boolean);
          const match = filter === "all" || !own.length || own.includes(filter);
          row.toggleAttribute("data-dim", !match);
          if (match) shown++;
        }
        for (const button of root.querySelectorAll(".evo-workflow__filter button")) button.setAttribute("aria-pressed", String(button.getAttribute("data-path") === filter));
        const empty = root.querySelector(".evo-workflow__empty");
        if (empty) empty.hidden = shown > 0;
        if (announce) {
          fire(root, "evo:workflow-filter", { filter, shown });
          if (typeof opts.onFilter === "function") opts.onFilter(filter);
        }
      }
      function setFilter(id) {
        const next = str(id);
        if (!paths().some(item => str(item.id) === next)) return false;
        filter = next;
        applyFilter(true);
        return true;
      }
      inst.on(root, "click", event => { const button = event.target.closest?.(".evo-workflow__filter button"); if (button) setFilter(button.getAttribute("data-path")); });
      if (opts.filter) filter = str(opts.filter);
      render();
      return {
        element: root,
        filter: () => filter, setFilter,
        setCurrent(index) {
          const rows = [...root.querySelectorAll(".evo-workflow__step")];
          current = Number.isInteger(index) && rows[index] ? index : null;
          rows.forEach((row, i) => { if (i === current) row.setAttribute("aria-current", "step"); else row.removeAttribute("aria-current"); });
          opts.current = current;
          return current;
        },
        update(next = {}) { if (!inst.alive) return; opts = { ...opts, ...next }; if (next.filter !== undefined) filter = str(next.filter); render(); },
        destroy: inst.destroy
      };
    }

    /* ---------- ApiPropertyTable ---------- */
    function propRows(doc, rows) {
      return make(doc, "dl", { class: "evo-props__list" }, list(rows).filter(row => row && str(row.key ?? row.name)).map(row => {
        const def = row.default === undefined || row.default === null || row.default === "" ? null : str(row.default);
        return make(doc, "div", { class: "evo-props__row" },
          make(doc, "dt", { class: "evo-props__key" },
            make(doc, "code", { class: "evo-props__name", text: str(row.key ?? row.name) }),
            make(doc, "span", { class: "evo-props__meta" },
              str(row.type) ? make(doc, "span", { class: "evo-props__type", text: str(row.type) }) : null,
              row.required ? make(doc, "span", { class: "evo-props__req", text: "required" }) : null,
              def !== null ? make(doc, "span", { text: "default " + def }) : null)),
          make(doc, "dd", { class: "evo-props__desc" },
            make(doc, "p", { text: str(row.description) || "—" }),
            str(row.example) ? make(doc, "code", { class: "evo-props__example", text: str(row.example) }) : null));
      }));
    }
    function apiPropertyTable(host, options = {}) {
      if (!isEl(host)) return null;
      const doc = docOf(host);
      const inst = claim(host);
      let opts = { ...options };
      const root = make(doc, "div", { class: "evo-props" });
      inst.element = root;
      host.append(root);
      const render = () => { root.setAttribute("aria-label", str(opts.label || "Properties")); root.replaceChildren(propRows(doc, opts.rows)); };
      render();
      return { element: root, update(next = {}) { if (!inst.alive) return; opts = { ...opts, ...next }; render(); }, destroy: inst.destroy };
    }

    /* ---------- DocSearch: native <dialog> palette ---------- */
    const QUESTION = /\?\s*$|^(how|what|why|when|where|which|who|can|does|do|is|are|should)\b/i;
    function highlight(doc, parent, text, term) {
      const value = str(text);
      const at = term ? value.toLowerCase().indexOf(term.toLowerCase()) : -1;
      if (at < 0) { parent.append(doc.createTextNode(value)); return parent; }
      parent.append(doc.createTextNode(value.slice(0, at)), make(doc, "mark", { text: value.slice(at, at + term.length) }), doc.createTextNode(value.slice(at + term.length)));
      return parent;
    }
    function docSearch(host, options = {}) {
      if (!isEl(host)) return null;
      const doc = docOf(host);
      const inst = claim(host);
      let opts = { ...options };
      let facet = "all", hits = [], rows = [], sel = 0, trigger = null;
      const listId = uid("search-list");
      const dialog = make(doc, "dialog", { class: "evo-dialog evo-doc-search", "aria-label": str(opts.label || "Search docs") });
      const input = make(doc, "input", { type: "text", autocomplete: "off", spellcheck: "false", role: "combobox", "aria-expanded": "true", "aria-controls": listId, "aria-autocomplete": "list", "aria-label": str(opts.label || "Search docs") });
      const facetsBar = make(doc, "div", { class: "evo-doc-search__facets", role: "group", "aria-label": "Filter results" });
      const listEl = make(doc, "ul", { class: "evo-doc-search__list", id: listId, role: "listbox", "aria-label": "Results" });
      const foot = make(doc, "div", { class: "evo-doc-search__foot" });
      dialog.append(make(doc, "div", { class: "evo-doc-search__in" }, icon(doc, "search"), input, make(doc, "kbd", { class: "evo-kbd", text: "Esc" })), facetsBar, listEl, foot);
      inst.element = dialog;
      host.append(dialog);
      const facets = () => list(opts.facets).filter(item => item && str(item.id));
      const commands = () => {
        const fromFacets = facets().map(item => ({ prefix: "/" + str(item.id), label: str(item.label || item.id), facet: str(item.id) }));
        const builtIn = [{ prefix: "/stale", label: "Stale or review-due pages", match: item => item.stale === true || /^(stale|review|review-due|caution)$/i.test(str(item.status)) }];
        const custom = list(opts.commands).filter(item => item && /^\/\S+$/.test(str(item.prefix)));
        const seen = new Set();
        return [...custom, ...fromFacets, ...builtIn].filter(item => !seen.has(item.prefix) && seen.add(item.prefix));
      };
      function renderChrome() {
        input.placeholder = str(opts.placeholder || "Search pages, ports, commands");
        facetsBar.hidden = !facets().length;
        facetsBar.replaceChildren(...[{ id: "all", label: "All" }, ...facets()].map(item => make(doc, "button", { type: "button", class: "evo-doc-search__facet", "data-facet": str(item.id), "aria-pressed": String(str(item.id) === facet), text: str(item.label || item.id) })));
        const all = commands();
        const cmdHint = [...all.filter(item => item.prefix !== "/stale").slice(0, 2), ...all.filter(item => item.prefix === "/stale")].map(item => item.prefix).join("  ");
        foot.replaceChildren(
          make(doc, "span", {}, make(doc, "kbd", { class: "evo-kbd", text: "↑" }), make(doc, "kbd", { class: "evo-kbd", text: "↓" }), "Move"),
          make(doc, "span", {}, make(doc, "kbd", { class: "evo-kbd", text: "Enter" }), "Open"),
          cmdHint ? make(doc, "span", {}, "Commands", make(doc, "span", { class: "evo-doc-search__meta", text: cmdHint })) : null);
      }
      function parse() {
        const raw = input.value.trim();
        if (!raw.startsWith("/")) return { raw, term: raw, command: null, partial: null };
        const [first, ...rest] = raw.split(/\s+/);
        const command = commands().find(item => item.prefix.toLowerCase() === first.toLowerCase()) || null;
        return { raw, term: command ? rest.join(" ") : "", command, partial: command ? null : first.toLowerCase() };
      }
      function run() {
        const { raw, term, command, partial } = parse();
        const words = term.toLowerCase().split(/\s+/).filter(Boolean);
        const activeFacet = command?.facet || (facet !== "all" ? facet : null);
        rows = [];
        if (partial !== null) {
          for (const item of commands().filter(cmd => cmd.prefix.toLowerCase().startsWith(partial))) rows.push({ kind: "command", group: "Commands", command: item });
        } else {
          hits = list(opts.items).filter(item => item && str(item.title)).filter(item => {
            if (activeFacet && str(item.facet) !== activeFacet) return false;
            if (typeof command?.match === "function" && !command.match(item)) return false;
            const hay = [item.title, item.summary, ...[item.keywords].flat(), item.meta].map(str).join(" ").toLowerCase();
            return words.every(word => hay.includes(word));
          }).slice(0, Number(opts.maxResults) || 50);
          for (const item of hits) rows.push({ kind: "item", group: str(item.group) || str(facets().find(f => str(f.id) === str(item.facet))?.label) || "Results", item });
          if (typeof opts.onAsk === "function" && term && (!hits.length || QUESTION.test(term))) rows.push({ kind: "ask", group: str(opts.askGroup || "Assistant"), query: term });
        }
        sel = 0;
        const nodes = [];
        let group = null;
        rows.forEach((row, index) => {
          if (row.group !== group) { group = row.group; nodes.push(make(doc, "li", { class: "evo-doc-search__group", role: "presentation", text: group })); }
          const id = listId + "-" + index;
          const li = make(doc, "li", { class: "evo-doc-search__item", role: "option", id, "data-index": String(index), "aria-selected": String(index === sel), "data-ask": row.kind === "ask" ? "" : null });
          const tx = make(doc, "span", { class: "evo-doc-search__tx" });
          if (row.kind === "command") {
            li.append(icon(doc, "arrow"));
            tx.append(make(doc, "strong", { text: row.command.prefix }), make(doc, "small", { text: str(row.command.label) }));
          } else if (row.kind === "ask") {
            li.append(icon(doc, "chat"));
            tx.append(highlight(doc, make(doc, "strong", {}), str(opts.askLabel || "Ask Assistant") + ": “" + row.query + "”", ""), make(doc, "small", { text: "Opens the Assistant with your question. Nothing sends until you press Send." }));
          } else {
            li.append(icon(doc, str(row.item.icon) === "port" || str(row.item.facet) === "ports" ? "port" : "doc"));
            tx.append(highlight(doc, make(doc, "strong", {}), row.item.title, words[0] || ""), highlight(doc, make(doc, "small", {}), row.item.summary, words[0] || ""));
          }
          li.append(tx);
          if (row.kind === "item" && str(row.item.meta)) li.append(highlight(doc, make(doc, "span", { class: "evo-doc-search__meta" }), row.item.meta, words[0] || ""));
          nodes.push(li);
        });
        if (!rows.length) {
          nodes.push(make(doc, "li", { class: "evo-doc-search__empty", role: "presentation", text: raw ? "Nothing matches “" + raw + "”. " + str(opts.emptyHint || "Try a page name, a port or a command like /stale.") : str(opts.emptyHint || "Type to search.") }));
        }
        listEl.replaceChildren(...nodes);
        if (rows.length) input.setAttribute("aria-activedescendant", listId + "-0"); else input.removeAttribute("aria-activedescendant");
      }
      function move(delta) {
        if (!rows.length) return;
        moveTo((sel + delta + rows.length) % rows.length);
      }
      function moveTo(index) {
        if (!rows.length) return;
        sel = Math.max(0, Math.min(rows.length - 1, index));
        for (const li of listEl.querySelectorAll(".evo-doc-search__item")) li.setAttribute("aria-selected", String(Number(li.getAttribute("data-index")) === sel));
        const current = listEl.querySelector("#" + CSS.escape(listId + "-" + sel));
        input.setAttribute("aria-activedescendant", listId + "-" + sel);
        current?.scrollIntoView?.({ block: "nearest" });
      }
      function choose(index) {
        const row = rows[index];
        if (!row) return;
        if (row.kind === "command") { input.value = row.command.prefix + " "; run(); input.focus(); return; }
        const query = input.value.trim();
        close();
        if (row.kind === "ask") opts.onAsk(row.query, { query });
        else if (typeof opts.onSelect === "function") opts.onSelect({ ...row.item }, { query });
        else { const href = safeHref(row.item.href); if (href) winOf(host).location.assign(href); }
      }
      function open(origin = doc.activeElement, query = "") {
        if (!inst.alive) return false;
        if (dialog.open) { input.focus(); return true; }
        trigger = origin;
        input.value = str(query);
        renderChrome();
        run();
        dialog.showModal();
        input.focus();
        return true;
      }
      function close() { if (dialog.open) dialog.close(); return true; }
      inst.on(input, "input", run);
      inst.on(input, "keydown", event => {
        if (event.key === "ArrowDown") { event.preventDefault(); move(1); }
        else if (event.key === "ArrowUp") { event.preventDefault(); move(-1); }
        // Rex R1 M2: Home and End jump to the first and last result (Shift+Home/End still select text in the field).
        else if ((event.key === "Home" || event.key === "End") && !event.shiftKey && rows.length) { event.preventDefault(); moveTo(event.key === "Home" ? 0 : rows.length - 1); }
        else if (event.key === "Enter") { event.preventDefault(); choose(sel); }
      });
      inst.on(facetsBar, "click", event => {
        const button = event.target.closest?.("[data-facet]");
        if (!button) return;
        facet = button.getAttribute("data-facet");
        renderChrome();
        run();
        input.focus();
      });
      inst.on(listEl, "click", event => { const li = event.target.closest?.(".evo-doc-search__item"); if (li) choose(Number(li.getAttribute("data-index"))); });
      inst.on(listEl, "mousemove", event => { const li = event.target.closest?.(".evo-doc-search__item"); if (li && Number(li.getAttribute("data-index")) !== sel) move(Number(li.getAttribute("data-index")) - sel); });
      inst.on(dialog, "click", event => { if (event.target === dialog) close(); });
      inst.on(dialog, "close", () => {
        const back = trigger;
        trigger = null;
        if (back?.isConnected && back !== doc.body && back.getClientRects?.().length) back.focus({ preventScroll: true });
        fire(host, "evo:doc-search", { open: false });
      });
      /* Rex R1 M2 shortcuts (read live, so update({ shortcut }) applies): Cmd/Ctrl+K opens the palette unless shortcut is false;
         shortcut: true also adds "/". Neither fires while this host is hidden or inert (a closed drawer), while focus sits in an
         editor or inside another open dialog, or after another handler (such as the EVO OS top-bar search) took the key. */
      inst.on(doc, "keydown", event => {
        if (opts.shortcut === false || event.defaultPrevented || event.altKey) return;
        const command = (event.metaKey || event.ctrlKey) && typeof event.key === "string" && event.key.toLowerCase() === "k";
        const slash = opts.shortcut === true && event.key === "/" && !event.metaKey && !event.ctrlKey;
        if (!command && !slash) return;
        if (!host.isConnected || host.closest("[hidden], [inert]")) return;
        const active = doc.activeElement;
        const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(active?.tagName || "") || active?.isContentEditable;
        if (slash && (typing || dialog.open)) return;
        if (command && active?.isContentEditable) return;
        const otherModal = active?.closest?.("dialog[open], [aria-modal='true']");
        if (otherModal && otherModal !== dialog && !otherModal.contains(host)) return;
        event.preventDefault();
        if (dialog.open) { input.focus(); input.select(); } else open(active);
      });
      renderChrome();
      return {
        element: dialog, open, close, isOpen: () => dialog.open, query: () => input.value,
        setItems(items) { opts.items = list(items); if (dialog.open) run(); },
        update(next = {}) { if (!inst.alive) return; opts = { ...opts, ...next }; renderChrome(); if (dialog.open) run(); },
        destroy() { if (dialog.open) dialog.close(); inst.destroy(); }
      };
    }

    /* ---------- Evo.docsAppearance: the saved Docs look, painted on one subtree ---------- */
    function readLook({ app = "docs", defaultWorld = "harbor-slate", defaultAccent } = {}) {
      const savedWorld = storage("evo.world:" + app);
      const savedAccent = storage("evo.accent:" + app);
      const world = own(DATA.worlds, savedWorld) ? savedWorld : own(DATA.worlds, defaultWorld) ? defaultWorld : "harbor-slate";
      const accent = own(DATA.accents, savedAccent) ? savedAccent
        : !own(DATA.worlds, savedWorld) && own(DATA.accents, defaultAccent) ? defaultAccent
        : DATA.worlds[world].accent;
      return { app, world, accent };
    }
    // The tools/build.mjs mapping: the World's mode tokens, then the Accent's fill/on/ink/deep (and inv in light mode only).
    function resolveTokens({ world, accent, theme } = {}) {
      const mode = theme === "light" ? "light" : "dark";
      const w = own(DATA.worlds, world) ? world : "harbor-slate";
      const a = own(DATA.accents, accent) ? accent : DATA.worlds[w].accent;
      const tokens = {};
      for (const [name, value] of Object.entries(DATA.worlds[w][mode])) tokens["--" + name] = value;
      const { fill, on, ink, deep, inv } = DATA.accents[a][mode];
      Object.assign(tokens, { "--accent": fill, "--on-accent": on, "--accent-ink": ink, "--accent-deep": deep });
      if (inv) tokens["--accent-inv"] = inv;
      return tokens;
    }
    function applyScope(target, options = {}) {
      if (!isEl(target)) return null;
      scopes.get(target)?.();
      const doc = docOf(target), html = doc.documentElement, view = winOf(target);
      let opts = { mode: "docs", app: "docs", ...options };
      const written = new Set();
      let current = null;
      const hostTheme = () => html.getAttribute("data-theme") === "light" ? "light" : "dark";
      function clear() {
        for (const name of written) target.style.removeProperty(name);
        written.clear();
        target.style.removeProperty("color-scheme");
        for (const name of ["data-evo-docs-world", "data-evo-docs-accent", "data-evo-docs-theme"]) target.removeAttribute(name);
      }
      function paint() {
        if (opts.mode === "host") {
          clear();
          target.setAttribute("data-evo-docs-scope", "host");
          current = { mode: "host" };
          return current;
        }
        const look = readLook(opts);
        const theme = opts.theme === "light" || opts.theme === "dark" ? opts.theme : hostTheme();
        const tokens = resolveTokens({ ...look, theme });
        // Dark has no --accent-inv or --positive/caution/negative-inv: "initial" blocks a light host's value from leaking in
        // (var() then falls back exactly as on a dark :root).
        if (theme === "dark") for (const name of Object.keys(resolveTokens({ ...look, theme: "light" }))) if (!own(tokens, name)) tokens[name] = "initial";
        for (const name of [...written]) if (!own(tokens, name)) { target.style.removeProperty(name); written.delete(name); }
        for (const [name, value] of Object.entries(tokens)) { target.style.setProperty(name, value); written.add(name); }
        target.style.setProperty("color-scheme", theme);
        target.setAttribute("data-evo-docs-scope", "docs");
        target.setAttribute("data-evo-docs-world", look.world);
        target.setAttribute("data-evo-docs-accent", look.accent);
        target.setAttribute("data-evo-docs-theme", theme);
        current = { mode: "docs", ...look, theme };
        fire(target, "evo:docs-scope", { ...current });
        return current;
      }
      const observer = typeof view.MutationObserver === "function" ? new view.MutationObserver(() => { if (opts.mode !== "host" && !opts.theme) paint(); }) : null;
      observer?.observe(html, { attributes: true, attributeFilter: ["data-theme"] });
      const onStorage = event => {
        if (opts.mode === "host") return;
        if (event.key === null || event.key === "evo.world:" + opts.app || event.key === "evo.accent:" + opts.app) paint();
      };
      view.addEventListener("storage", onStorage);
      paint();
      const stop = () => {
        observer?.disconnect();
        view.removeEventListener("storage", onStorage);
        clear();
        target.removeAttribute("data-evo-docs-scope");
        if (scopes.get(target) === stop) scopes.delete(target);
      };
      stop.update = (next = {}) => { opts = { ...opts, ...next }; return paint(); };
      stop.refresh = () => paint();
      stop.state = () => current ? { ...current } : null;
      scopes.set(target, stop);
      return stop;
    }

    /* ---------- Evo.docsDrawer: contextual help on .evo-sidepanel ---------- */
    function readColorMode() { const saved = storage(COLOR_MODE_KEY); return saved === "host" || saved === "docs" ? saved : "docs"; }
    function freezeFragment(value) {
      if (!value || typeof value !== "object" || Array.isArray(value)) return null;
      const title = str(value.title).trim();
      if (!title) return null;
      const deep = item => {
        if (Array.isArray(item)) return Object.freeze(item.map(deep));
        if (item && typeof item === "object") return Object.freeze(Object.fromEntries(Object.entries(item).filter(([, v]) => typeof v !== "function").map(([k, v]) => [k, deep(v)])));
        return item;
      };
      return deep({ ...value, title, facts: list(value.facts), actions: list(value.actions), blocks: list(value.blocks) });
    }
    const ctxTitle = ctx => str(ctx?.title || ctx?.label || ctx?.href || ctx?.id) || "this screen";
    // Rex R1 M1: a context is identified by appId + route (or href) + section (+ id); title/label only when none of those exist.
    const ctxKey = ctx => {
      if (ctx === null || ctx === undefined) return "";
      if (typeof ctx !== "object") return "v:" + str(ctx);
      const parts = [ctx.appId, ctx.route || ctx.href, ctx.section, ctx.id].map(str);
      return parts.some(Boolean) ? "k:" + parts.join("\u0001") : "t:" + str(ctx.title || ctx.label);
    };

    function docsDrawer(panel, options = {}) {
      if (!isEl(panel) || !panel.classList.contains("evo-sidepanel")) throw new TypeError("Evo.docsDrawer(panel): panel must be an .evo-sidepanel element");
      if (typeof options.load !== "function") throw new TypeError("Evo.docsDrawer(panel, options): options.load(context, { signal }) is required");
      const sp = sidepanel(panel);
      if (!sp) throw new TypeError("Evo.docsDrawer(panel): the side panel runtime rejected this element");
      drawers.get(panel)?.destroy();
      const doc = docOf(panel), view = winOf(panel);
      // Rex R1 B1: everything the drawer adds to the panel is recorded so destroy() can hand back the panel exactly as it was.
      const original = [...panel.childNodes];
      const hadClass = panel.classList.contains("evo-docs-drawer");
      const addedAttrs = [];
      const opts = { ...options };
      const assistant = opts.assistant && isEl(opts.assistant.element) ? opts.assistant : null;
      const timeoutMs = Number.isFinite(opts.timeoutMs) && opts.timeoutMs > 0 ? opts.timeoutMs : 4000;
      const cleanups = [];
      const on = (target, type, fn, o) => { target.addEventListener(type, fn, o); cleanups.push(() => target.removeEventListener(type, fn, o)); };
      let state = "closed", ctx = null, lastCtx = null, pendingCtx = null, fragment = null, reqSeq = 0, controller = null, timer = null, telemetry = null, tab = "docs", destroyed = false;
      let colorMode = opts.colorMode === "host" || opts.colorMode === "docs" ? opts.colorMode : readColorMode();
      const paneScroll = new WeakMap();

      // Structure: grip, head (title, sub, Search?, Wide, Close), [Docs | Assistant] tabs, Docs pane (scoped) and Assistant pane.
      panel.classList.add("evo-docs-drawer");
      const defaults = [["data-mode", "auto"], ["data-size", opts.size === "wide" || own({ sm: 1, md: 1, lg: 1 }, opts.size) ? opts.size : "lg"], ["data-sheet", "full"]];
      for (const [name, value] of defaults) if (!panel.hasAttribute(name)) { panel.setAttribute(name, value); addedAttrs.push(name); }
      const ids = { title: uid("docs-title"), docTitle: uid("docs-doc"), tabDocs: uid("docs-tab"), tabAsk: uid("docs-tab"), paneDocs: uid("docs-pane"), paneAsk: uid("docs-pane") };
      const heading = make(doc, "h2", { class: "evo-sidepanel__title", id: ids.title, text: str(opts.title || "Docs") });
      const sub = make(doc, "p", { class: "evo-sidepanel__sub", hidden: true });
      const actions = make(doc, "div", { class: "evo-sidepanel__actions" });
      const searchKey = opts.search ? make(doc, "button", { type: "button", class: "evo-key evo-key--sm evo-key--ghost", "aria-label": "Search docs", "aria-haspopup": "dialog", "data-docs-search": "" }, icon(doc, "search")) : null;
      actions.append(...[searchKey,
        opts.wideToggle === false ? null : make(doc, "button", { type: "button", class: "evo-key evo-key--sm evo-key--ghost", "data-evo-panel-wide": "", "aria-pressed": String(panel.getAttribute("data-size") === "wide"), text: "Wide" }),
        make(doc, "button", { type: "button", class: "evo-key evo-key--sm", "data-evo-panel-close": "", text: "Close" })].filter(Boolean));
      const head = make(doc, "header", { class: "evo-sidepanel__head" }, make(doc, "div", { class: "evo-sidepanel__titles" }, heading, sub), actions);
      const tabDocs = make(doc, "button", { type: "button", class: "evo-docs-drawer__tab", role: "tab", id: ids.tabDocs, "aria-controls": ids.paneDocs, "aria-selected": "true", "data-tab": "docs", text: "Docs" });
      const tabAsk = make(doc, "button", { type: "button", class: "evo-docs-drawer__tab", role: "tab", id: ids.tabAsk, "aria-controls": ids.paneAsk, "aria-selected": "false", tabindex: "-1", "data-tab": "assistant", text: str(opts.assistantLabel || "Assistant") });
      const tabRow = make(doc, "div", { class: "evo-docs-drawer__tabrow", hidden: !assistant }, make(doc, "div", { class: "evo-docs-drawer__tabs", role: "tablist", "aria-label": "Drawer view" }, tabDocs, tabAsk));
      const inner = make(doc, "div", { class: "evo-docs-drawer__inner" });
      const content = make(doc, "div", { class: "evo-docs-drawer__content" });
      const colorsSeg = make(doc, "div", { class: "evo-docs-drawer__seg", role: "radiogroup", "aria-label": "Docs colors" },
        make(doc, "button", { type: "button", role: "radio", "data-color-mode": "docs", text: "Use Evo Docs colors" }),
        make(doc, "button", { type: "button", role: "radio", "data-color-mode": "host", text: "Inherit app colors" }));
      inner.append(content, make(doc, "div", { class: "evo-docs-drawer__colors" }, make(doc, "span", { text: "Colors" }), colorsSeg));
      const body = make(doc, "div", { class: "evo-sidepanel__body evo-docs-drawer__body" }, inner);
      const banner = make(doc, "div", { class: "evo-docs-drawer__banner", role: "status", hidden: true });
      const docsPane = make(doc, "div", { class: "evo-docs-drawer__pane evo-docs-drawer__docs", id: ids.paneDocs, role: assistant ? "tabpanel" : null, "aria-labelledby": assistant ? ids.tabDocs : null }, body, banner);
      const askPane = make(doc, "div", { class: "evo-docs-drawer__pane evo-docs-drawer__assistant", id: ids.paneAsk, role: "tabpanel", "aria-labelledby": ids.tabAsk, hidden: true });
      askPane.inert = true;
      if (assistant) askPane.append(assistant.element);
      const grip = make(doc, "div", { class: "evo-sidepanel__grip" });
      const origLabelledBy = panel.getAttribute("aria-labelledby");
      panel.replaceChildren(...[opts.resizable === false ? null : grip, head, tabRow, docsPane, assistant ? askPane : null].filter(Boolean));
      // A label left behind by an earlier mount (its heading is gone) is replaced, never kept pointing at nothing.
      const labelledBy = panel.getAttribute("aria-labelledby");
      const labelLive = labelledBy && labelledBy.split(/\s+/).every(id => doc.getElementById(id));
      const ownsLabel = !labelLive && !panel.getAttribute("aria-label");
      if (ownsLabel) panel.setAttribute("aria-labelledby", ids.title);
      if (panel.hasAttribute("hidden") === false && !sp.isOpen()) panel.hidden = true;
      init(panel);

      const scope = applyScope(docsPane, { ...(opts.appearance || {}), mode: colorMode });
      const search = opts.search ? docSearch(docsPane, { ...opts.search, onAsk: opts.search.onAsk || (assistant ? query => askQuestion(query) : undefined) }) : null;
      function syncColorControls() {
        for (const button of colorsSeg.children) {
          const onMode = button.getAttribute("data-color-mode") === colorMode;
          button.setAttribute("aria-checked", String(onMode));
          button.tabIndex = onMode ? 0 : -1;
        }
      }
      syncColorControls();

      function setState(next) {
        state = next;
        panel.setAttribute("data-docs-state", next);
        fire(panel, "evo:docs-drawer", { state: next, context: ctx });
        // A throwing host callback is reported but never strands the drawer mid-transition.
        if (typeof opts.onState === "function") { try { opts.onState(next, ctx); } catch (error) { view.console?.error?.(error); } }
      }
      setState("closed");
      function stopTelemetry() { if (telemetry) view.clearInterval(telemetry); telemetry = null; }
      function cancel() {
        reqSeq++;
        if (controller) controller.abort();
        controller = null;
        if (timer) view.clearTimeout(timer);
        timer = null;
        stopTelemetry();
      }
      function fullHref(context) {
        let given = opts.fullDocsHref;
        if (typeof given === "function") { try { given = given(context); } catch { given = null; } }
        return safeHref(fragment?.href) || safeHref(given) || safeHref(context?.href);
      }
      function renderLoading(context) {
        sub.textContent = ctxTitle(context);
        sub.hidden = false;
        const words = list(opts.telemetry).length ? list(opts.telemetry).map(str) : ["Finding the page…", "Reading the summary…", "Laying out the steps…"];
        const status = make(doc, "p", { class: "evo-docs-drawer__telemetry", role: "status", text: words[0] });
        content.replaceChildren(make(doc, "div", { class: "evo-docs-drawer__loading", "aria-busy": "true" },
          make(doc, "span", { class: "evo-skeleton evo-docs-drawer__sk", "data-shape": "title" }),
          make(doc, "span", { class: "evo-skeleton evo-docs-drawer__sk", "data-shape": "strip" }),
          make(doc, "span", { class: "evo-skeleton evo-docs-drawer__sk", "data-shape": "line" }),
          make(doc, "span", { class: "evo-skeleton evo-docs-drawer__sk", "data-shape": "line-short" }), status));
        let step = 0;
        stopTelemetry();
        telemetry = view.setInterval(() => { step = Math.min(words.length - 1, step + 1); status.textContent = words[step]; }, 700);
      }
      function renderFallback(reason, context) {
        const why = { timeout: "The docs service took longer than " + Math.round(timeoutMs / 100) / 10 + " seconds to answer.",
          invalid: "The docs service answered with a page this drawer can't read.",
          error: "The docs service didn't answer. Your app is fine; only this help page is missing." }[reason] || "The docs service didn't answer.";
        const retry = make(doc, "button", { type: "button", class: "evo-key evo-key--sm", "data-docs-retry": "" }, icon(doc, "retry"), "Retry");
        const href = fullHref(context);
        content.replaceChildren(make(doc, "div", { class: "evo-docs-drawer__fallback", role: "status" },
          make(doc, "h3", { text: "Help for " + ctxTitle(context) + " didn't load" }),
          make(doc, "p", { text: why }),
          make(doc, "div", {}, retry, href ? make(doc, "a", { class: "evo-key evo-key--sm evo-key--ghost", href, target: "_blank", rel: "noopener noreferrer", "data-docs-full": "" }, "Open full Docs", icon(doc, "ext")) : null)));
      }
      function renderBlocks(blocks) {
        const out = [];
        let steps = [];
        const flush = () => { if (steps.length) { out.push(make(doc, "ol", { class: "evo-workflow__phase" }, stepNodes(doc, steps))); steps = []; } };
        for (const block of blocks) {
          if (!block || typeof block !== "object") continue;
          if (block.type === "step") { steps.push(block); continue; }
          flush();
          if (block.type === "paragraph") out.push(make(doc, "p", { text: str(block.text) }));
          else if (block.type === "heading") out.push(make(doc, "h3", { text: str(block.text) }));
          else if (block.type === "warning") out.push(make(doc, "div", { class: "evo-docs-drawer__warning", role: "note" }, make(doc, "strong", { text: str(block.title) || "Watch out" }), make(doc, "p", { text: str(block.text) })));
          else if (block.type === "code") out.push(make(doc, "pre", { class: "evo-code", "data-lang": str(block.lang) || null }, make(doc, "code", { text: str(block.code ?? block.text) })));
          else if (block.type === "link") {
            const href = safeHref(block.href);
            const label = str(block.label || block.text || block.href);
            if (href) {
              const external = /^https?:/i.test(href);
              out.push(make(doc, "a", { class: "evo-docs-drawer__link", href, target: external ? "_blank" : null, rel: external ? "noopener noreferrer" : null }, label, icon(doc, external ? "ext" : "arrow")));
            } else out.push(make(doc, "p", { text: label }));
          } else if (block.type === "props") { const holder = make(doc, "div"); apiPropertyTable(holder, { rows: block.rows, label: block.label }); out.push(holder); }
          else if (block.type === "diagram-stack") {
            out.push(make(doc, "ul", { class: "evo-diagram__stack", "data-static": "", "aria-label": str(block.label || "Services by group") }, list(block.groups).map(group => make(doc, "li", {},
              make(doc, "span", { class: "evo-diagram__stack-group", text: str(group?.label) }),
              make(doc, "ul", {}, list(group?.nodes).map(node => make(doc, "li", {}, make(doc, "div", { class: "evo-diagram__stack-node", "data-path": node?.path ? "" : null },
                str(node?.label), make(doc, "span", { class: "evo-docs-mono", text: str(node?.meta) })))))))));
          } else if (block.type === "diagram") { const holder = make(doc, "div"); archDiagram(holder, { ...block, minScale: 0 }); out.push(holder); }
        }
        flush();
        return out;
      }
      function renderFragment(frag, context) {
        sub.textContent = ctxTitle(context);
        sub.hidden = false;
        const tone = toneOf(frag.status);
        const meta = make(doc, "div", { class: "evo-docs-drawer__meta" },
          str(frag.depth) ? make(doc, "span", { text: str(frag.depth) }) : null,
          str(frag.section) ? make(doc, "span", { text: str(frag.section) }) : null);
        const stripHost = make(doc, "div");
        if (str(frag.summary) || frag.facts.length || frag.actions.length || str(frag.status) || str(frag.verifiedAt)) {
          docSummaryStrip(stripHost, {
            purpose: frag.summary, facts: frag.facts,
            freshness: { tone, label: str(frag.statusLabel) || STATUS_WORDS[tone], detail: str(frag.verifiedAt) ? "Checked " + str(frag.verifiedAt) : "" },
            actions: frag.actions, onAction: typeof opts.onAction === "function" ? action => opts.onAction(action, frag) : undefined, headingLevel: 4
          });
        }
        const href = fullHref(context);
        if (destroyed || state !== "loading") return false;
        const ask = assistant ? make(doc, "button", { type: "button", class: "evo-key evo-key--sm", "data-docs-ask": "" }, icon(doc, "chat"), str(opts.askLabel || "Ask Assistant about this section")) : null;
        const full = href ? make(doc, "a", { class: "evo-key evo-key--sm evo-key--ghost", href, target: "_blank", rel: "noopener noreferrer", "data-docs-full": "" }, "Open full Docs", icon(doc, "ext")) : null;
        content.replaceChildren(
          make(doc, "h3", { class: "evo-docs-drawer__doc-title", id: ids.docTitle, tabindex: "-1", text: frag.title }),
          meta.childNodes.length ? meta : null,
          stripHost.firstChild ? stripHost.firstChild : null,
          ask || full ? make(doc, "div", { class: "evo-docs-drawer__acts" }, ask, full) : null,
          make(doc, "div", { class: "evo-docs-drawer__blocks" }, renderBlocks(frag.blocks)));
        return true;
      }
      // Returns false when the host cancelled this load from inside onState("loading") (close, destroy or a newer open):
      // the request is then never sent and the caller must not open the panel.
      function startLoad(context) {
        cancel();
        const id = ++reqSeq;
        ctx = context;
        fragment = null;
        setState("loading");
        if (id !== reqSeq || destroyed || state !== "loading") return false;
        renderLoading(context);
        body.scrollTop = 0;
        const ac = new AbortController();
        controller = ac;
        let timedOut = false;
        const settle = () => { view.clearTimeout(timer); timer = null; controller = null; stopTelemetry(); };
        const fail = reason => { fragment = null; renderFallback(reason, context); setState("fallback"); };
        timer = view.setTimeout(() => {
          if (id !== reqSeq) return;
          timedOut = true;
          ac.abort();
          settle();
          fail("timeout");
        }, timeoutMs);
        let pending;
        try { pending = Promise.resolve(opts.load(context, { signal: ac.signal })); } catch (error) { pending = Promise.reject(error); }
        pending.then(result => {
          if (id !== reqSeq || timedOut || ac.signal.aborted) return;
          settle();
          // Rex R1 B2: validation and rendering share one guard, so a hostile or malformed fragment (null-prototype objects,
          // throwing getters, a { toString: null } title) lands on the retryable fallback instead of a stuck Loading state.
          try {
            const frag = freezeFragment(result);
            if (!frag) { fail("invalid"); return; }
            fragment = frag;
            const committed = renderFragment(frag, context);
            if (!committed || id !== reqSeq || destroyed || state !== "loading") { fragment = null; return; }
          } catch (error) {
            if (id !== reqSeq || destroyed || state !== "loading") return;
            fail("invalid");
            return;
          }
          if (id !== reqSeq || destroyed || state !== "loading") return;
          setState("ready");
        }, () => {
          if (id !== reqSeq || timedOut || ac.signal.aborted) return;
          settle();
          fail("error");
        });
        return true;
      }
      function hideBanner() { banner.hidden = true; banner.replaceChildren(); pendingCtx = null; }
      function rememberScroll(pane) {
        const saved = [pane, ...pane.querySelectorAll("*")].filter(node => node.scrollTop || node.scrollLeft).map(node => [node, node.scrollTop, node.scrollLeft]);
        paneScroll.set(pane, saved);
      }
      function restoreScroll(pane) {
        for (const [node, top, left] of paneScroll.get(pane) || []) { node.scrollTop = top; node.scrollLeft = left; }
      }
      function setTab(next, { focus = false } = {}) {
        const want = next === "assistant" && assistant ? "assistant" : "docs";
        if (want === tab) { if (focus) (want === "docs" ? tabDocs : tabAsk).focus(); return tab; }
        const [from, to] = want === "docs" ? [askPane, docsPane] : [docsPane, askPane];
        rememberScroll(from);
        from.hidden = true;
        from.inert = true;
        to.hidden = false;
        to.inert = false;
        restoreScroll(to);
        tab = want;
        for (const button of [tabDocs, tabAsk]) {
          const active = button.getAttribute("data-tab") === tab;
          button.setAttribute("aria-selected", String(active));
          button.tabIndex = active ? 0 : -1;
        }
        if (focus) (tab === "docs" ? tabDocs : tabAsk).focus();
        fire(panel, "evo:docs-drawer-tab", { tab });
        // If the panel was reopened straight to Assistant, Docs stayed deferred until the reader switches back to Docs.
        if (tab === "docs" && sp.isOpen() && state === "closed" && !opening && !destroyed) {
          if (lastCtx !== null && lastCtx !== undefined) startLoad(lastCtx);
          else open(null);
        }
        return tab;
      }
      function askAssistant(info) {
        if (!assistant) return false;
        const payload = { label: str(info.label), summary: str(info.summary), href: str(info.href), section: str(info.section) };
        if (typeof assistant.onAskSection === "function") assistant.onAskSection({ ...payload });
        else if (typeof assistant.chat?.setContext === "function") {
          assistant.chat.setContext({ label: payload.label, summary: payload.href ? payload.href + " — " + payload.summary : payload.summary, itemId: payload.href || payload.label });
        }
        setTab("assistant");
        const composer = assistant.element.querySelector("textarea, input[type='text'], [contenteditable='true']");
        if (composer) composer.focus({ preventScroll: true }); else tabAsk.focus();
        return true;
      }
      // A search question goes into an empty composer as a draft (never sent, never over a typed draft).
      function askQuestion(query) {
        if (!assistant) return false;
        setTab("assistant");
        const composer = assistant.element.querySelector("textarea, input[type='text']");
        if (composer && !composer.value.trim()) { composer.value = str(query); composer.dispatchEvent(new (winOf(composer).Event)("input", { bubbles: true })); }
        if (composer) composer.focus({ preventScroll: true }); else tabAsk.focus();
        return true;
      }
      function askAboutSection() {
        if (!fragment) return false;
        const section = str(fragment.section || fragment.depth);
        return askAssistant({ label: section ? fragment.title + " · " + section : fragment.title, summary: str(fragment.summary), href: safeHref(fragment.href) || "", section });
      }
      function setColorMode(mode) {
        if (mode !== "docs" && mode !== "host") return colorMode;
        colorMode = mode;
        storage(COLOR_MODE_KEY, mode);
        scope.update({ mode });
        syncColorControls();
        fire(panel, "evo:docs-drawer-colors", { mode });
        return colorMode;
      }
      // Rex R1 B3: open() re-checks after every host callback. A close(), destroy() or newer open() run from onState inside
      // this call wins: the panel is not opened and no request is sent. While open() runs, the panel's own open event never
      // starts a second load.
      let opening = false;
      function open(context, trigger) {
        if (destroyed) return false;
        const wasOpening = opening;
        opening = true;
        try {
          const next = context === undefined || context === null ? lastCtx : context;
          lastCtx = next;
          hideBanner();
          setTab("docs");
          if (next === undefined || next === null) {
            cancel();
            const seq = reqSeq;
            ctx = null;
            setState("ready");
            if (seq !== reqSeq || destroyed || state !== "ready") return false;
            content.replaceChildren(make(doc, "p", { class: "evo-docs-drawer__doc-sub", text: str(opts.emptyText || "Pick something on the page to see its help here.") }));
          } else if (!startLoad(next)) return false;
          if (!sp.isOpen()) sp.open(trigger || doc.activeElement);
          return true;
        } finally { opening = wasOpening; }
      }
      function close() {
        if (destroyed) return false;
        cancel();
        hideBanner();
        const was = sp.isOpen();
        if (was) sp.close();
        if (state !== "closed") setState("closed");
        return was;
      }
      function notifyContext(next) {
        if (destroyed || next === undefined || next === null) return false;
        if (state === "closed") { lastCtx = next; return false; }
        const key = ctxKey(next);
        // Rex R1 M1: coming back to the context on screen (A, then B, then A) clears the pending "Context changed" bar.
        if (key === ctxKey(ctx)) { if (pendingCtx !== null) hideBanner(); return false; }
        if (key === ctxKey(pendingCtx)) return false;
        pendingCtx = next;
        const show = make(doc, "button", { type: "button", class: "evo-key evo-key--sm evo-key--primary", "data-docs-show": "" }, str(opts.showHelpLabel || "Show help for this screen"));
        const dismiss = make(doc, "button", { type: "button", class: "evo-diagram__x", "aria-label": "Dismiss", "data-docs-dismiss": "" }, icon(doc, "x"));
        banner.replaceChildren(make(doc, "span", { class: "evo-docs-drawer__banner-text" }, "Context changed to ", make(doc, "b", { text: ctxTitle(next) })), show, dismiss);
        banner.hidden = false;
        fire(panel, "evo:docs-drawer-context", { context: next });
        return true;
      }

      on(panel, "evo:sidepanel", event => {
        if (event.target !== panel) return;
        if (event.detail?.open === false) { cancel(); hideBanner(); if (state !== "closed") setState("closed"); }
        // An open from outside the drawer API (a data-evo-panel-toggle key) loads the last context once when Docs is active.
        // Reopening straight to Assistant skips fetching Docs until the reader switches back to the Docs tab. Resize, the grip
        // and the Wide key re-announce open: true while the drawer is already loading or ready, so they never refetch.
        else if (event.detail?.open === true && state === "closed" && !opening && tab !== "assistant") {
          if (lastCtx !== null && lastCtx !== undefined) startLoad(lastCtx);
          else open(null);
        }
      });
      on(panel, "click", event => {
        const target = event.target;
        const tabButton = target.closest?.(".evo-docs-drawer__tab");
        if (tabButton) { setTab(tabButton.getAttribute("data-tab")); return; }
        if (target.closest?.("[data-docs-retry]")) { if (ctx !== null) startLoad(ctx); return; }
        if (target.closest?.("[data-docs-ask]")) { askAboutSection(); return; }
        if (target.closest?.("[data-docs-show]")) { const next = pendingCtx; if (next) open(next); return; }
        if (target.closest?.("[data-docs-dismiss]")) { hideBanner(); return; }
        if (target.closest?.("[data-docs-search]")) { search?.open(target.closest("[data-docs-search]")); return; }
        const mode = target.closest?.("[data-color-mode]")?.getAttribute("data-color-mode");
        if (mode) setColorMode(mode);
      });
      on(panel, "keydown", event => {
        const tabButton = event.target.closest?.(".evo-docs-drawer__tab");
        if (tabButton && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
          event.preventDefault();
          setTab(event.key === "Home" ? "docs" : event.key === "End" ? "assistant" : tab === "docs" ? "assistant" : "docs", { focus: true });
          return;
        }
        const radio = event.target.closest?.("[data-color-mode]");
        if (radio && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
          event.preventDefault();
          setColorMode(colorMode === "docs" ? "host" : "docs");
          colorsSeg.querySelector('[data-color-mode="' + colorMode + '"]')?.focus();
        }
      });
      // Escape order: a nested open DocSearch (a modal <dialog>) closes itself; an open diagram inspector closes next; only
      // then does Evo.sidepanel close the drawer. Capture phase runs before the side panel's document handler.
      on(doc, "keydown", event => {
        if (event.key !== "Escape" || event.defaultPrevented || !sp.isOpen()) return;
        const target = event.target;
        const nested = target.closest?.("dialog[open]");
        if (nested && nested !== panel) return;
        if (!(panel.contains(target) || target === doc.body || target === doc.documentElement)) return;
        const inspector = docsPane.querySelector(".evo-diagram__inspector:not([hidden])");
        if (!inspector) return;
        event.preventDefault();
        event.stopPropagation();
        const diagram = diagrams.get(inspector.closest(".evo-diagram"));
        if (diagram) diagram.closeInspector(); else inspector.hidden = true;
      }, true);
      if (typeof opts.intercept === "string" && opts.intercept) {
        on(doc, "click", event => {
          if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const link = event.target.closest?.(opts.intercept);
          if (!link || panel.contains(link)) return;
          event.preventDefault();
          // Rex R1 M1: the link's href passes the same allowlist as every rendered link before load() ever sees it. An unsafe
          // href ("//host", "/\host", javascript:, data:) with no data-evo-docs-id is blocked outright: no navigation, no load.
          const raw = link.getAttribute("href");
          const href = raw === null ? null : safeHref(raw);
          const id = link.getAttribute("data-evo-docs-id") || undefined;
          if (raw !== null && !href && !id) return;
          open({ href: href || undefined, title: str(link.getAttribute("data-evo-docs-title") || link.textContent).trim(), id }, link);
        });
      }

      const handle = {
        element: panel, docs: docsPane, assistant: assistant ? askPane : null, search,
        open, close, notifyContext, setColorMode, setTab,
        colorMode: () => colorMode, tab: () => tab, state: () => state, context: () => ctx, fragment: () => fragment,
        askAboutSection,
        // Rex R1 B1: destroy() closes the panel in this tick (scrim, aria-modal, the page's inert and the open state all go
        // now, not after the exit motion), then hands the panel back as it was mounted: its own children, no drawer class,
        // state, default attributes or aria-labelledby, and no listeners. A remount on the same panel starts clean.
        destroy() {
          if (destroyed) return;
          destroyed = true;
          cancel();
          hideBanner();
          search?.close();
          if (sp.isOpen()) sp.close();
          if (state !== "closed") setState("closed");
          panel.classList.remove("is-closing");
          if (typeof panel.close === "function") { if (panel.open) panel.close(); } else panel.hidden = true;
          for (const fn of cleanups.splice(0)) { try { fn(); } catch {} }
          search?.destroy();
          scope?.();
          panel.replaceChildren(...original);
          if (!hadClass) panel.classList.remove("evo-docs-drawer");
          panel.removeAttribute("data-docs-state");
          for (const name of addedAttrs) panel.removeAttribute(name);
          if (origLabelledBy !== null) panel.setAttribute("aria-labelledby", origLabelledBy);
          else if (ownsLabel && panel.getAttribute("aria-labelledby") === ids.title) panel.removeAttribute("aria-labelledby");
          if (drawers.get(panel) === handle) drawers.delete(panel);
        }
      };
      drawers.set(panel, handle);
      return handle;
    }

    /* Declarative hooks: data-evo-doc-summary, data-evo-depth, data-evo-diagram, data-evo-workflow and data-evo-props carry JSON. */
    function safeJson(text) { try { return JSON.parse(text); } catch { return null; } }
    function initDocs(scope) {
      if (typeof scope?.querySelectorAll !== "function") return;
      const pick = selector => { const found = [...scope.querySelectorAll(selector)]; if (scope.matches?.(selector)) found.unshift(scope); return found; };
      const hooks = [["data-evo-doc-summary", docSummaryStrip], ["data-evo-depth", depthToggle], ["data-evo-diagram", archDiagram], ["data-evo-workflow", workflowRail], ["data-evo-props", apiPropertyTable]];
      for (const [attr, factory] of hooks) {
        for (const node of pick("[" + attr + "]")) {
          if (instances.has(node)) continue;
          const raw = node.getAttribute(attr).trim();
          const data = raw ? safeJson(raw) : {};
          if (data && typeof data === "object") factory(node, data);
        }
      }
    }

    return {
      initDocs, docSummaryStrip, depthToggle, archDiagram, workflowRail, apiPropertyTable, docSearch, docsDrawer, safeHref,
      docsAppearance: { read: readLook, resolveTokens, applyScope }
    };
  })();
  function initDocs(scope) { return docsKit.initDocs(scope); }

  /* ---------- v1.9.0 EVO OS Companion: Evo.mountChat(host, options) ----------
     One engine, three layouts (docked in an .evo-sidepanel, a full page with a History column, or a corner launcher) and two
     looks (data-look="deck", the default flush machined console, or "sheet", the floating capsule). It is concatenated ahead of
     evo-core.js, so its top level only declares; core helpers (markSvg, openPanel, closePanel, panelWide, emit) are read at call time.
     Untrusted text is escaped before any Markdown formatting, and links keep only https:, http:, / and # targets. */

  /* v1.18.0 Workspace folder bridge, shared by Evo.railTransport and the Cog's Workspace folder control (one IIFE).
     It knows where each page's Rail lives and holds Rail's last confirmed workspace state in memory only, one bucket per
     (normalized Rail URL, lowercase app id): EvoRail's store is the one source of truth, so nothing here is ever written to
     localStorage. Writes (PUT/DELETE) to one bucket run strictly in order on a bridge-owned timeout, never a caller's signal,
     so a Cog closing mid-save still stores Rail's answer; a read that overlaps any write in its bucket is dropped as stale. */
  const workspaceBridge = (function () {
    const transports = new Map();
    const registeredRails = new Set();
    const states = new Map();
    const buckets = new Map();
    let latest = null, unnamed = null;
    const STATE_KEYS = ["hasOverride", "override", "defaultRepoPath", "defaultWorkspacePath", "defaultSource", "effectiveRepoPath", "effectiveWorkspacePath", "effectiveSource", "project"];
    const key = appId => String(appId ?? "").toLowerCase();
    const validAppId = value => typeof value === "string" && /^[A-Za-z0-9._-]{1,128}$/.test(value) && value !== "." && value !== "..";
    const hostname = () => { try { return String(window.location?.hostname || ""); } catch { return ""; } };
    const docBase = () => (typeof document !== "undefined" && document.baseURI) || "http://localhost/";
    const trimmed = baseUrl => String(baseUrl ?? "").trim().replace(/\/+$/, "");
    // One spelling per Rail: "/rail", "/rail/" and "http://host/rail" share a bucket.
    function railKey(baseUrl) {
      try { return new URL(trimmed(baseUrl) + "/api", docBase()).href.replace(/\/api$/, ""); } catch { return trimmed(baseUrl); }
    }
    const sameRail = (a, b) => railKey(a) === railKey(b);
    const bucketKey = (target, appId) => railKey(target.baseUrl) + "\0" + key(appId);
    function bucketOf(target, appId) {
      const id = bucketKey(target, appId);
      if (!buckets.has(id)) buckets.set(id, { writeEpoch: 0, pending: 0, readSeq: 0, readCommitted: 0, writeQueue: Promise.resolve() });
      return buckets.get(id);
    }
    // Any Rail URL under /keeper/rail needs Keeper's header, on every method.
    function keeperHeadersFor(baseUrl) {
      try {
        const target = new URL(trimmed(baseUrl) + "/api", docBase());
        return /^https?:$/.test(target.protocol) && /^\/keeper\/rail(?:\/|$)/.test(target.pathname) ? { "X-Evo-Keeper": "1" } : {};
      } catch { return {}; }
    }
    function register(appId, { baseUrl, keeperHeaders, repoPath }) {
      const entry = { appId: String(appId || ""), baseUrl: String(baseUrl ?? ""), keeperHeaders: { ...keeperHeaders }, repoPath: String(repoPath || "") };
      registeredRails.add(railKey(entry.baseUrl));
      if (entry.appId) transports.set(key(entry.appId), entry); else unnamed = entry;
      latest = entry;
      // A Cog mounted before this transport grows its Workspace folder tab now (no ordering dependency).
      try { document.documentElement.dispatchEvent(new CustomEvent("evo:rail-register", { detail: { appId: entry.appId, baseUrl: entry.baseUrl } })); } catch { /* A listener never breaks a transport. */ }
      return entry;
    }
    const ownTransport = appId => (appId ? transports.get(key(appId)) : null) || null;
    /* An app's own transport wins. Another app's transport is borrowed only when it cannot be the wrong Rail: an unnamed
       (page-wide) transport was registered, or every registered transport points at the same Rail. */
    function transportFor(appId) {
      const own = ownTransport(appId);
      if (own) return own;
      if (unnamed) return unnamed;
      return registeredRails.size === 1 ? latest : null;
    }
    /* Where this page's Rail lives, or null (an offline or static page makes no request at all): explicit URL, then a
       registered Evo.railTransport, then Keeper's /keeper/rail on a *.ts.net host, then loopback Rail when allowed.
       Overrides calls always carry the Keeper header a /keeper/rail URL needs, whatever a chat transport opted out of. */
    function resolveRailTarget(appId, explicit, allowLoopback = false) {
      if (explicit === false || explicit === "off" || explicit === "false") return null;
      if (typeof explicit === "string" && explicit.trim()) {
        const baseUrl = trimmed(explicit);
        return { baseUrl, keeperHeaders: keeperHeadersFor(baseUrl), source: "explicit" };
      }
      const known = transportFor(appId);
      if (known) return { baseUrl: known.baseUrl, keeperHeaders: keeperHeadersFor(known.baseUrl), source: "transport" };
      const name = hostname();
      if (/\.ts\.net$/i.test(name)) return { baseUrl: "/keeper/rail", keeperHeaders: { "X-Evo-Keeper": "1" }, source: "tailnet" };
      if (allowLoopback && /^(?:127\.0\.0\.1|localhost|\[::1\])$/i.test(name)) return { baseUrl: "http://127.0.0.1:47830", keeperHeaders: {}, source: "loopback" };
      return null;
    }
    const isObject = value => Boolean(value) && typeof value === "object" && !Array.isArray(value);
    const filled = value => typeof value === "string" && value.trim() !== "";
    // An HTTP 200 counts only when it is a whole Rail answer for this app and this method.
    function validPayload(expectedAppId, method, dryRun, data) {
      if (!isObject(data) || data.ok !== true) return false;
      if (typeof data.appId !== "string" || data.appId.toLowerCase() !== key(expectedAppId)) return false;
      if (typeof data.hasOverride !== "boolean") return false;
      if (data.hasOverride && !(isObject(data.override) && (filled(data.override.repoPath) || filled(data.override.workspacePath)))) return false;
      if (method === "PUT") return dryRun ? data.saved === false : data.saved === true && data.hasOverride === true;
      if (method === "DELETE") return data.reset === true && data.hasOverride === false;
      return true;
    }
    // One overrides call: { status, ok, data }; a network failure throws. A malformed 200 is an error, never a state.
    async function request(target, appId, method = "GET", body = null, signal) {
      const init = { method, credentials: "same-origin", cache: "no-store", signal,
        headers: { Accept: "application/json", ...(body ? { "Content-Type": "application/json" } : {}), ...target.keeperHeaders } };
      if (body) init.body = JSON.stringify(body);
      const response = await window.fetch(target.baseUrl + "/api/v1/cloudroom/overrides/" + encodeURIComponent(appId), init);
      let data = null;
      try { data = await response.json(); } catch { data = null; }
      if (!response.ok || (isObject(data) && data.ok === false)) return { status: response.status, ok: false, data };
      if (!validPayload(appId, method, body?.dryRun === true, data)) return { status: response.status, ok: false, data: { error: "invalid_response" } };
      return { status: response.status, ok: true, data };
    }
    // Stores a confirmed (never a dryRun) Rail answer for one (Rail, app) and tells every listener when it changed.
    function remember(target, appId, data) {
      if (!target || !validAppId(appId) || !isObject(data)) return null;
      const next = Object.fromEntries(STATE_KEYS.map(name => [name, data[name] ?? null]));
      next.hasOverride = data.hasOverride === true;
      const id = bucketKey(target, appId);
      const before = states.get(id);
      states.set(id, next);
      if (JSON.stringify(before) !== JSON.stringify(next)) {
        try { document.documentElement.dispatchEvent(new CustomEvent("evo:workspace-change", { detail: { appId, railUrl: railKey(target.baseUrl), ...next } })); } catch { /* A listener never breaks a save. */ }
      }
      return next;
    }
    const getOverride = (target, appId) => (target && states.get(bucketKey(target, appId))) || null;
    const copy = state => state ? JSON.parse(JSON.stringify(state)) : null;
    // A GET that began while a write was pending, overlapped one, or landed behind a newer GET is stale and never stored.
    async function read(target, appId, signal) {
      const bucket = bucketOf(target, appId);
      const startEpoch = bucket.writeEpoch, writing = bucket.pending > 0, seq = ++bucket.readSeq;
      const result = await request(target, appId, "GET", null, signal);
      if (writing || bucket.writeEpoch !== startEpoch || seq < bucket.readCommitted) return { ...result, stale: true };
      if (result.ok) { bucket.readCommitted = seq; remember(target, appId, result.data); }
      return result;
    }
    // Waits for any in-flight write in this bucket (up to ms) before reading live state at launch.
    async function waitWrites(target, appId, ms = 1500) {
      const bucket = bucketOf(target, appId);
      if (!bucket.pending) return;
      let timer = 0;
      try {
        await Promise.race([bucket.writeQueue, new Promise(resolve => { timer = setTimeout(resolve, ms); })]);
      } finally { if (timer) clearTimeout(timer); }
    }
    // Save (PUT dryRun false) and Reset (DELETE) run one at a time per bucket, in call order; the epoch moves on start and end.
    function write(target, appId, method, body) {
      const bucket = bucketOf(target, appId);
      bucket.writeEpoch++;
      bucket.pending++;
      const run = async () => {
        try {
          const signal = typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(10000) : undefined;
          const result = await request(target, appId, method, body, signal);
          if (result.ok) { bucket.readCommitted = ++bucket.readSeq; remember(target, appId, result.data); }
          return result;
        } finally { bucket.writeEpoch++; bucket.pending--; }
      };
      const next = bucket.writeQueue.then(run, run);
      bucket.writeQueue = next.catch(() => {});
      return next;
    }
    const save = (target, appId, repoPath) => write(target, appId, "PUT", { repoPath, dryRun: false });
    const reset = (target, appId) => write(target, appId, "DELETE", null);
    // The repoPath configured by this app's own transport only (never another app's).
    const configuredRepoPath = appId => transports.get(key(appId))?.repoPath || "";
    const defaultAppId = () => latest?.appId || null;
    // The public API looks where the Cog looks: railUrl, else the page's <html data-evo-rail-url>, else resolution as above.
    function pageRail(railUrl) {
      if (railUrl !== undefined) return railUrl;
      try { return document.documentElement.getAttribute("data-evo-rail-url") ?? undefined; } catch { return undefined; }
    }
    // Evo.workspace.state: the confirmed state on this app's Rail (or railUrl's), or null.
    function snapshot(appId, { railUrl } = {}) {
      if (!validAppId(appId)) return null;
      return copy(getOverride(resolveRailTarget(appId, pageRail(railUrl), true), appId));
    }
    // Evo.workspace.load: one GET, stored like the Cog's own load; null when no Rail is configured, Rail says no or fails.
    async function load(appId, { railUrl, signal } = {}) {
      if (!validAppId(appId)) return null;
      const target = resolveRailTarget(appId, pageRail(railUrl), true);
      if (!target) return null;
      try {
        const result = await read(target, appId, signal);
        return result.ok ? copy(getOverride(target, appId)) : null;
      } catch { return null; }
    }
    return { register, ownTransport, resolveRailTarget, request, read, waitWrites, save, reset, remember, getOverride, snapshot, load, configuredRepoPath,
      defaultAppId, validAppId, keeperHeadersFor, railKey, sameRail, validPayload };
  })();

  const chatKit = (function () {
    const CHAT_PATHS = {
      mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3",
      up: "M12 19V5M6 11l6-6 6 6",
      stop: "M7.5 7.5h9v9h-9z",
      thumbUp: "M7 10v10H4V10zM7 10l4-7c1.5 0 2.5 1 2.2 2.6L12.6 9H18a2 2 0 0 1 2 2.3l-1.2 6.4A2.5 2.5 0 0 1 16.3 20H7",
      thumbDown: "M7 14V4H4v10zM7 14l4 7c1.5 0 2.5-1 2.2-2.6L12.6 15H18a2 2 0 0 0 2-2.3l-1.2-6.4A2.5 2.5 0 0 0 16.3 4H7",
      refresh: "M19.5 11A7.5 7.5 0 0 0 6 6.6L4 8.5M4 4v4.5h4.5M4.5 13A7.5 7.5 0 0 0 18 17.4l2-1.9M20 20v-4.5h-4.5",
      more: "M5.5 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0zM11 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0zM16.5 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0z",
      wide: "M4 5h16v14H4zM14 5v14",
      back: "M15 6l-6 6 6 6",
      pin: "M9 4h6l-1 6 4 3v1H6v-1l4-3zM12 14v6",
      archive: "M4 5h16v4H4zM5 9v10h14V9M10 13h4",
      wrap: "M4 5h16v4H4zM5 9v10h14V9M9.5 13.5l2 2 3.5-3.5",
      edit: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
      file: "M7 3h7l5 5v13H7zM14 3v5h5",
      right: "M9 6l6 6-6 6",
      x: "M7 7l10 10M17 7 7 17",
      launch: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
    };
    const glyph = (name, size = 16) => '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'
      + (CHAT_PATHS[name] || (Object.hasOwn(P, name) ? P[name] : P.spark)) + '"/></svg>';
    const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
    const pad = value => String(value).padStart(2, "0");
    const clock = (date = new Date()) => pad(date.getHours()) + ":" + pad(date.getMinutes());
    // v1.16.2: a token count is a finite number >= 0; NaN, Infinity, negatives and non-numbers read as 0.
    const safeCount = value => typeof value === "number" && Number.isFinite(value) && value > 0 ? value : 0;
    // Millions read "1M", "1.2M" or "2M", never "1000k".
    const kilo = raw => {
      const value = safeCount(raw);
      return value >= 999500 ? (value / 1000000).toFixed(1).replace(/\.0$/, "") + "M"
        : value >= 1000 ? (value / 1000).toFixed(value >= 10000 ? 0 : 1).replace(/\.0$/, "") + "k" : String(Math.round(value));
    };
    const bytes = value => value >= 1048576 ? (value / 1048576).toFixed(1) + " MB" : value >= 1024 ? Math.round(value / 1024) + " KB" : value + " B";
    const tokensOf = text => Math.ceil(String(text || "").length / 4);
    let chatSeq = 0;
    const uid = prefix => prefix + "-" + (++chatSeq).toString(36) + Math.random().toString(36).slice(2, 6);
    const wait = (ms, signal) => new Promise((resolve, reject) => {
      if (signal?.aborted) { reject(new DOMException("Stopped", "AbortError")); return; }
      const timer = setTimeout(resolve, ms);
      signal?.addEventListener("abort", () => { clearTimeout(timer); reject(new DOMException("Stopped", "AbortError")); }, { once: true });
    });

    /* ---------- Safe streaming Markdown ----------
       Links are validated after the browser's own URL parsing: https:, http:, #anchors and same-origin single-slash paths only
       (javascript:, data:, vbscript: and protocol-relative //host targets render as plain text).
       Only bare line-break tags are restored from escaped text, after inline code has been held out. */
    const baseHref = () => (typeof document !== "undefined" && document.baseURI) || "http://localhost/";
    function safeHref(raw) {
      const href = String(raw ?? "").trim();
      if (!href || /[\s<>"'`\\\u0000-\u001f\u007f]/.test(href)) return null;
      if (href.startsWith("#")) return href;
      let url, base;
      try { base = new URL(baseHref()); url = new URL(href, base); } catch { return null; }
      if (/^https?:\/\//i.test(href)) return /^https?:$/.test(url.protocol) && url.host ? href : null;
      if (href.startsWith("/") && !href.startsWith("//") && url.origin === base.origin) return href;
      return null;
    }
    // Emphasis runs on escaped text only after code spans and links are held out, so a * or _ inside a URL never edits markup.
    const emphasis = html => html.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*\w])\*([^*\s][^*\n]*?)\*(?!\w)/g, "$1<em>$2</em>")
      .replace(/(^|[^_\w])_([^_\s][^_\n]*?)_(?!\w)/g, "$1<em>$2</em>");
    const inlineText = text => emphasis(esc(text).replace(/&lt;br(?: ?\/)?&gt;/gi, "<br>"));
    function inline(text, cites) {
      const held = [];
      const hold = html => "\u0000" + (held.push(html) - 1) + "\u0000";
      let out = String(text ?? "").replace(/\u0000/g, "").replace(/`([^`\n]+)`/g, (match, code) => hold("<code>" + esc(code) + "</code>"));
      out = out.replace(/\[([^\]\n]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
        const safe = safeHref(href);
        const body = inlineText(label);
        return hold(safe ? '<a href="' + esc(safe) + '"' + (safe.startsWith("#") ? "" : ' target="_blank" rel="noopener noreferrer"') + ">" + body + "</a>" : body);
      });
      out = inlineText(out)
        .replace(/\[(\d{1,2})\](?!\()/g, (match, n) => cites?.[n - 1]
          ? '<button type="button" class="evo-chat__cite" data-chat-cite="' + n + '" aria-label="Source ' + n + ": " + esc(cites[n - 1].title || "") + '">' + n + "</button>" : match);
      // A link label can hold a code span, so restore until no placeholder is left.
      for (let pass = 0; pass < 3 && out.includes("\u0000"); pass++) out = out.replace(/\u0000(\d+)\u0000/g, (match, i) => held[i] ?? "");
      return out;
    }
    function codeBlock(lang, body) {
      return '<div class="evo-chat__code"><div class="evo-chat__code-head"><span class="evo-chat__lang">' + esc(lang || "text") + '</span>'
        + '<button type="button" class="evo-chat__copy" data-chat-copy-code>' + glyph("copy", 14) + "<span>Copy</span></button></div>"
        + "<pre><code>" + esc(body) + "</code></pre></div>";
    }
    const isRule = line => /^\s*\|?\s*:?-{2,}:?\s*(?:\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line);
    const cells = line => line.trim().replace(/^\||\|$/g, "").split("|").map(cell => cell.trim());
    function markdown(source, cites = []) {
      const lines = String(source ?? "").replace(/\u0000/g, "").replace(/\r\n?/g, "\n").split("\n");
      const html = [];
      let para = [];
      const flush = () => { if (para.length) html.push("<p>" + inline(para.join("\n"), cites).replace(/\n/g, "<br>") + "</p>"); para = []; };
      for (let i = 0; i < lines.length;) {
        const line = lines[i];
        const fence = /^\s*```\s*([\w+#.-]*)\s*$/.exec(line);
        if (fence) {
          flush();
          const body = [];
          for (i++; i < lines.length && !/^\s*```\s*$/.test(lines[i]); i++) body.push(lines[i]);
          i++;
          html.push(codeBlock(fence[1], body.join("\n")));
          continue;
        }
        const heading = /^(#{1,4})\s+(.+)$/.exec(line);
        if (heading) { flush(); html.push("<h" + heading[1].length + ">" + inline(heading[2], cites) + "</h" + heading[1].length + ">"); i++; continue; }
        if (line.includes("|") && isRule(lines[i + 1] || "")) {
          flush();
          const head = cells(line);
          const rows = [];
          for (i += 2; i < lines.length && lines[i].includes("|") && lines[i].trim(); i++) rows.push(cells(lines[i]));
          html.push('<div class="evo-scroll-x evo-chat__table" role="region" aria-label="Table" tabindex="0"><table><thead><tr>'
            + head.map(cell => "<th>" + inline(cell, cites) + "</th>").join("") + "</tr></thead><tbody>"
            + rows.map(row => "<tr>" + head.map((_, c) => "<td>" + inline(row[c] || "", cites) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>");
          continue;
        }
        if (/^\s*>/.test(line)) {
          flush();
          const quote = [];
          for (; i < lines.length && /^\s*>/.test(lines[i]); i++) quote.push(lines[i].replace(/^\s*>\s?/, ""));
          html.push("<blockquote>" + markdown(quote.join("\n"), cites) + "</blockquote>");
          continue;
        }
        const item = /^\s*([-*+]|\d+[.)])\s+(.*)$/.exec(line);
        if (item) {
          flush();
          const ordered = /\d/.test(item[1]);
          const items = [];
          for (; i < lines.length; i++) {
            const next = /^\s*([-*+]|\d+[.)])\s+(.*)$/.exec(lines[i]);
            if (!next || /\d/.test(next[1]) !== ordered) break;
            const task = /^\[( |x|X)\]\s+(.*)$/.exec(next[2]);
            items.push(task
              ? '<li class="evo-chat__task"><input type="checkbox" disabled' + (task[1] === " " ? "" : " checked") + ' aria-label="' + (task[1] === " " ? "Not done" : "Done") + '"> ' + inline(task[2], cites) + "</li>"
              : "<li>" + inline(next[2], cites) + "</li>");
          }
          html.push((ordered ? "<ol>" : "<ul>") + items.join("") + (ordered ? "</ol>" : "</ul>"));
          continue;
        }
        if (!line.trim()) { flush(); i++; continue; }
        para.push(line);
        i++;
      }
      flush();
      return html.join("");
    }

    /* ---------- Built-in demo transport: any standalone page works interactively ---------- */
    const DEMO_REPLIES = {
      fix: "The scheduler. Both jobs hit a **late start**: the backup overran to `02:07`, and the scheduler dropped them instead of re-queuing [1] [2].\n\n- Added a `10`-minute grace window.\n- Late jobs now re-queue once, then alert.\n\n```ts\nexport const GRACE_MS = 10 * 60_000; // 10 min\n```",
      summary: "## This week\n\n| Day | Runs | Failed | p95 |\n|---|---|---|---|\n| Mon | 124 | 1 | 4m 02s |\n| Tue | 128 | 2 | 4m 12s |\n| Wed | 131 | 0 | 3m 58s |\n\nFailure rate held at **1.6%**. Both failures were late starts behind the `db backup` window [1].",
      plain: "Here is what I found. The run ledger shows **128** runs today with a `1.6%` failure rate [1].\n\n1. Two jobs dropped after a late start.\n2. The backup overran its window by `7m`.\n\nAsk me to fix the scheduler, or open the ledger to review each run."
    };
    const DEMO_SOURCES = [
      { title: "sync-12-08.log", source: "logs/sync-12-08.log · line 212", excerpt: "02:07:14 scheduler: window closed for orders→warehouse, job skipped (late start)" },
      { title: "Run ledger", source: "Ops Console · Last 24 hours", excerpt: "orders → warehouse 02:00 Dropped, late start · customers → crm 02:00 Dropped, late start" }
    ];
    async function demoSend(request) {
      const { text, emit, signal, attempt } = request;
      if (/\bfail/i.test(text) && attempt === 1) { await wait(650, signal); throw new Error("Network unreachable"); }
      emit({ type: "thinking", text: "Reading the request against the current run context." });
      for (let i = 1; i <= 4; i++) { await wait(220, signal); emit({ type: "thinking", text: " Checking step " + i + ".", tokens: 60 * i }); }
      const fix = /fix|scheduler|diff|edit|test/i.test(text);
      if (fix) {
        emit({ type: "tool", id: "read", icon: "book", verb: "Read", target: "logs/sync-12-08.log", status: "running" });
        await wait(420, signal);
        emit({ type: "tool", id: "read", status: "done", meta: "212 lines", ms: 300, output: "02:00:00 orders→warehouse queued\n02:07:14 scheduler: window closed, job skipped (late start)" });
        emit({ type: "tool", id: "edit", icon: "edit", verb: "Edited", target: "src/sync/schedule.ts", status: "running" });
        await wait(520, signal);
        emit({ type: "tool", id: "edit", status: "done", added: 3, removed: 1, ms: 1100, diff: { start: 42, lines: ["-if (now > win.end) return skip(job);", "+if (now > win.end + GRACE_MS) {", "+  return requeue(job, { once: true });", "+}"] } });
      }
      emit({ type: "cite", sources: DEMO_SOURCES });
      const reply = fix ? DEMO_REPLIES.fix : /summar|week|table/i.test(text) ? DEMO_REPLIES.summary : DEMO_REPLIES.plain;
      for (const chunk of reply.match(/[\s\S]{1,6}/g)) { await wait(18, signal); emit({ type: "text", delta: chunk }); }
      emit({ type: "done" });
    }
    async function demoAttach(file, { progress, signal, attempt }) {
      for (let p = 10; p <= 100; p += 18) { await wait(110, signal); progress(Math.min(p, 100)); if (p > 50 && /fail/i.test(file.name) && attempt === 1) throw new Error("Upload failed"); }
      return { id: uid("file") };
    }

    const DEFAULTS = {
      app: "default", name: "Assistant", product: "EVO OS Companion", layout: "docked", look: "deck",
      models: ["Gemini 4 Neon", "Grok 4.7", "Claude Opus 5.5", "Codex GPT-6.2 Sol"], efforts: ["Low", "Medium", "High", "Max"], modes: ["Auto-edit", "Ask first", "Plan"],
      welcome: "What should we look into?",
      starters: [
        { icon: "pulse", title: "Explain last night's failures", sub: "Reads the run ledger and logs", prompt: "Why did last night's staging sync drop two jobs?" },
        { icon: "terminal", title: "Fix the scheduler", sub: "Proposes a diff you approve", prompt: "Fix the scheduler so late jobs re-queue once" },
        { icon: "chart", title: "Summarize this week", sub: "Runs, failure rate and p95", prompt: "Summarize this week's sync runs as a table" },
        { icon: "shield", title: "Review a migration", sub: "Checks scope before it runs", prompt: "Review the staging migration before it runs" }
      ]
    };
    const SLASH = [
      ["/new", "Start a new topic"], ["/clear", "Clear this topic"], ["/model", "Choose the model"], ["/effort", "Set reasoning effort"],
      ["/mode", "Auto-edit, Ask first or Plan"], ["/history", "Open topic history"], ["/compact", "Summarize and free context"], ["/context", "Show context usage"],
      ["/wrap", "Curate, save to Brain and archive"]
    ];
    // The context pill's structured keys; every value is trimmed text (a summary up to 2000 characters, the rest 400).
    const ABOUT_KEYS = ["label", "summary", "itemId", "appId", "repoPath"];
    // Only strings (and finite numbers from a host) are read; an object such as {"toString":null} from storage is dropped, never coerced.
    const aboutText = value => typeof value === "string" ? value.trim() : typeof value === "number" && Number.isFinite(value) ? String(value) : "";
    // Each key is checked on its own, so a malformed label drops only the label and keeps a valid appId/repoPath route.
    const cleanAbout = value => {
      if (!value || typeof value !== "object") return null;
      // A label must be a string (About: 42 never renders); ids may be finite numbers from a host.
      const fields = ABOUT_KEYS.map(key => [key, (key === "label" ? typeof value.label === "string" ? value.label.trim() : "" : aboutText(value[key])).slice(0, key === "summary" ? 2000 : 400)]).filter(([, text]) => text);
      return fields.length ? Object.fromEntries(fields) : null;
    };
    const WRAP_PROMPT = "Wrap and curate this topic: summarize what we decided or changed in 2–3 concise bullets, record any lasting decisions or lessons to EvoBrain V2 (and any reusable fast-path into this app's companion playbook if warranted), and note if anything remains open.";
    const DEFAULT_CONTEXT = 200000;
    // A context label names a fresh topic until its first message: at most 42 characters.
    const contextTitle = label => { const text = String(label ?? "").replace(/\s+/g, " ").trim(); return text.length > 42 ? text.slice(0, 40).trimEnd() + "…" : text; };
    // One plain line (<= 96 characters) from a wrap reply: markdown markers stripped, a lead-in line ending in ":" skipped.
    function summaryLine(text) {
      const lines = String(text ?? "").split(/\r?\n/).map(line => line.replace(/^\s*(?:#{1,6}\s+|>\s*|[-*+]\s+(?:\[[ xX]\]\s+)?|\d+[.)]\s+)/, "")
        .replace(/\[([^\]\n]*)\]\([^)\s]*\)/g, "$1").replace(/\[\d{1,2}\]/g, "").replace(/[*_`~]+/g, "").replace(/\s+/g, " ").trim()).filter(Boolean);
      const line = lines.find(entry => !entry.endsWith(":")) || lines[0] || "";
      return line.length > 96 ? line.slice(0, 95).trimEnd() + "…" : line;
    }
    // v1.15.0: "connecting" and "unavailable" are honest transport states; unlike "offline" they never block a send or a retry.
    const STATUS_TEXT = { online: "Online", thinking: "Thinking", waiting: "Waiting on you", offline: "Offline", connecting: "Connecting", unavailable: "Unavailable" };
    const KICKER = { permission: "Needs your OK", question: "Assistant is asking", plan: "Plan ready", confirm: "Confirm plan" };
    const DAY = 86400000;

    function seedHistory(now) {
      return [
        { title: "Grace window tests", sub: "Running the scheduler suite", updated: now - 18 * 60000, status: "working" },
        { title: "Broker reconciliation drift", sub: "2 edits · approved", updated: now - DAY - 3600000, pinned: true },
        { title: "Backup overlap at 01:30", sub: "Waiting on your OK", updated: now - DAY - 7200000, status: "waiting" },
        { title: "Q3 run cost review", sub: "Answered", updated: now - 9 * DAY },
        { title: "Old webhook retries", sub: "Archived", updated: now - 21 * DAY, archived: true }
      ];
    }

    /* ---------- v1.15.0 Evo.railTransport(options): the official Evo Rail adapter ----------
       GET  <baseUrl>/api/v1/agents/providers  probes which of the four providers Rail can run (offline → status "unavailable").
       POST <baseUrl>/api/v1/agents/chat       sends { appId, domain, repoPath, provider, prompt, context, ... } and renders the reply;
                                               a 503 or any non-2xx fails the message with Rail's reason. Nothing is ever faked.
       POST <baseUrl>/api/v1/cloudroom/open    opens a project-aware Cloudroom thread; if Rail is unreachable it copies a
                                               ready-to-paste room-cli command instead and says so. */
    // v1.16.2: context is each provider's real context window in tokens; Rail's probe may override it (contextWindow or maxContext).
    const RAIL_PROVIDERS = [
      { id: "gemini-4-neon", label: "Gemini 4 Neon", harness: "acp-antigravity", context: 1000000 },
      { id: "grok-4.7", label: "Grok 4.7", harness: "acp-grok", context: 2000000 },
      { id: "claude-opus-5-5", label: "Claude Opus 5.5", harness: "claude-code", context: 1000000 },
      { id: "gpt-6.2-sol", label: "Codex GPT-6.2 Sol", harness: "codex", context: 400000 }
    ];
    let warnedKeeperHeader = false;
    async function clip(text) {
      try { await navigator.clipboard.writeText(text); return true; } catch { /* Fall back to a hidden textarea. */ }
      try {
        const area = Object.assign(document.createElement("textarea"), { value: text });
        area.style.cssText = "position:fixed;opacity:0";
        document.body.append(area); area.select();
        const ok = document.execCommand("copy");
        area.remove();
        return Boolean(ok);
      } catch { return false; }
    }
    function railTransport(config = {}) {
      const { baseUrl = "/rail", appId = "", domain = "", repoPath = "", defaultProvider = "gemini-4-neon", posture = "chat-only",
        getContext = null, onCloudroomOpen = null, keeperHeader } = config;
      const root = String(baseUrl).replace(/\/+$/, "");
      const url = path => root + path;
      const providersUrl = url("/api/v1/agents/providers");
      let targetsKeeper = false;
      try {
        const target = new URL(providersUrl, baseHref());
        targetsKeeper = /^https?:$/.test(target.protocol) && /^\/keeper\/rail(?:\/|$)/.test(target.pathname);
      } catch { /* Invalid URLs go through the existing fetch error path. */ }
      if (targetsKeeper && keeperHeader === false && !warnedKeeperHeader) {
        warnedKeeperHeader = true;
        console.warn("Evo.railTransport: /keeper/rail requires X-Evo-Keeper. With keeperHeader: false, Keeper can return 403 Missing X-Evo-Keeper header.");
      }
      const keeperHeaders = (keeperHeader === undefined ? targetsKeeper : keeperHeader) ? { "X-Evo-Keeper": "1" } : {};
      const headers = (accept = "application/json") => ({ "Content-Type": "application/json", Accept: accept, ...keeperHeaders });
      // v1.18.0: the Cog's Workspace folder control finds this Rail through the bridge (no request is made here).
      workspaceBridge.register(appId, { baseUrl: root, keeperHeaders, repoPath });
      // Overrides calls to this Rail always carry the header /keeper/rail needs, even with keeperHeader: false on chat.
      const selfTarget = { baseUrl: root, keeperHeaders: workspaceBridge.keeperHeadersFor(root) };
      /* Which folder a turn runs in: the item's own repoPath, then the saved override for that app on its Rail, then that
         app's configured repoPath (or this transport's when no separate transport owns targetAppId), then "" (Rail default). */
      const targetFor = targetAppId => {
        const own = targetAppId && targetAppId.toLowerCase() !== String(appId || "").toLowerCase() ? workspaceBridge.ownTransport(targetAppId) : null;
        return own
          ? { target: { baseUrl: own.baseUrl, keeperHeaders: workspaceBridge.keeperHeadersFor(own.baseUrl) }, fallbackRepo: own.repoPath }
          : { target: selfTarget, fallbackRepo: repoPath };
      };
      const workspaceRoute = (targetAppId, itemPath) => {
        const { target, fallbackRepo } = targetFor(targetAppId);
        const state = workspaceBridge.getOverride(target, targetAppId);
        const overridePath = state?.hasOverride
          ? String(state.override?.repoPath || state.override?.workspacePath || state.effectiveRepoPath || state.effectiveWorkspacePath || "") : "";
        const item = String(itemPath || "");
        return { repoPath: item || overridePath || fallbackRepo, overridePath: item ? "" : overridePath, state: item ? null : state, target };
      };
      let providers = RAIL_PROVIDERS.map(item => ({ ...item, available: null, reason: "" }));
      const order = list => { const first = list.find(item => item.id === defaultProvider); return first ? [first, ...list.filter(item => item !== first)] : list; };
      providers = order(providers);
      let chat = null;
      let reachable = null;
      // Every send bumps the epoch, so a slow provider probe never overwrites the status a newer reply already set.
      let epoch = 0;
      // Rail ids allow ASCII letters, digits, - _ . up to 128 characters.
      const railId = value => String(value ?? "").replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 128);
      // Rail's CloudroomBridge embeds context.itemTitle and context.itemSummary in the spawned thread, so both names ride along.
      const wire = about => about ? { ...about, itemTitle: about.label, ...(about.summary ? { itemSummary: about.summary } : {}) } : null;
      const cleanLabel = label => label === "Gemini 4 Neon (High)" ? "Gemini 4 Neon" : label;
      const byLabel = label => { const want = cleanLabel(label); return providers.find(item => item.label === want || item.id === want) || providers[0]; };
      const appContext = () => { try { return typeof getContext === "function" ? getContext() ?? null : null; } catch { return null; } };
      const readJson = async response => { try { return await response.json(); } catch { return null; } };
      /* Rail replies { status, hint, error: "status: hint" }; known statuses read in plain English and always keep Rail's hint
         (v1.16.2), anything else keeps Rail's words. */
      const reasonOf = (data, response, provider) => {
        const status = typeof data?.status === "string" ? data.status : "";
        const hint = typeof data?.hint === "string" ? data.hint.trim() : "";
        switch (status) {
          case "timeout": return hint || provider.label + " timed out on this turn. Retry or simplify the ask.";
          case "cancelled": return "Stopped.";
          case "degraded": return hint ? provider.label + ": " + hint : provider.label + " hit an error on Rail";
          case "busy": return hint ? provider.label + " is busy: " + hint : provider.label + " is busy on Rail";
          case "unconfigured": return hint ? provider.label + " is not configured: " + hint : provider.label + " is not configured on Rail";
          case "workspace_required": return "This ask needs a workspace. Use Open in Cloudroom";
          default: break;
        }
        const error = typeof data?.error === "string" ? data.error : data?.error?.message;
        return String(error || [status, hint].filter(Boolean).join(": ") || data?.message || data?.reason || "Rail returned " + (response?.status ?? "an error"));
      };
      /* v1.16.2 honest status: only a network failure (including a body that drops mid-stream), a 502/503/504 without a Rail
         turn status, or status "unconfigured" marks the chat Unavailable. A timeout, a cancel, busy, degraded or any other turn-level error leaves the
         provider Online so Retry is one click, and a Rail-shaped reply proves Rail is reachable. */
      const markOnline = (clear = true) => { if (reachable !== true) { reachable = true; chat?.setStatus("online"); if (clear) chat?.notice(""); } };
      const markUnavailable = note => {
        epoch++;
        reachable = false;
        chat?.setStatus("unavailable");
        if (note) chat?.notice(note);
      };
      const stoppedError = () => Object.assign(new Error("Stopped."), { name: "AbortError" });
      const failTurn = (data, response, provider) => {
        const reason = reasonOf(data, response, provider);
        if (data?.status === "unconfigured") markUnavailable(reason.replace(/[.\s]+$/, "") + ". Pick another provider or configure it in Rail.");
        else if (data?.status !== "cancelled") markOnline();
        return new Error(reason);
      };
      // Only a string is a reply: an object such as { a: 1 } never renders as "[object Object]".
      const replyText = data => [data?.reply, data?.text, data?.content, data?.message?.content, data?.message].find(value => typeof value === "string") ?? "";
      // A Stop wins at every step: nothing is rendered, resolved or announced after request.signal aborts.
      const live = request => { if (request.signal?.aborted) throw stoppedError(); };
      // A finished turn renders its reply and returns the evo:rail-turn-complete detail; announce() fires it after commit.
      async function completeTurn(data, request, provider, body) {
        live(request);
        markOnline();
        const text = replyText(data);
        if (!String(text || "").trim()) throw new Error("Rail returned an empty reply");
        if (Array.isArray(data.sources) && data.sources.length) { await request.emit({ type: "cite", sources: data.sources }); live(request); }
        await request.emit({ type: "text", delta: String(text) });
        live(request);
        await request.emit({ type: "done", tokens: data.usage?.outputTokens ?? data.tokens });
        live(request);
        return { appId: body.appId, domain: body.domain, provider: provider.id, sessionId: body.sessionId, topicId: body.topicId, mutated: Boolean(data?.mutated), context: body.context };
      }
      /* v1.16.2: evo:rail-turn-complete fires only after the chat has committed the reply (request.committed resolves true),
         so a listener can never turn a finished reply into "Stopped", and a stopped or failed turn never fires it. A caller
         without request.committed (a host driving send() itself) hears it as send() resolves, never after a Stop. */
      function announce(request, detail) {
        const fire = () => {
          if (request.signal?.aborted) return;
          /* One event, heard once everywhere: it bubbles from the chat element through the page to window, so a second
             window copy would double every repaint. An unmounted chat falls back to window. */
          const host = chat?.element?.isConnected ? chat.element : window;
          try { host.dispatchEvent(new CustomEvent("evo:rail-turn-complete", { bubbles: true, detail })); } catch { /* A host listener never breaks the turn. */ }
        };
        if (typeof request.committed?.then === "function") request.committed.then(ok => { if (ok === true) fire(); }, () => {});
        else fire();
      }
      /* v1.16.2 SSE consumer: event:/data: frames parsed across any chunk boundary (LF, CRLF or CR line ends, ":" comments).
         agents.chat.started and .progress drive request.onProgress; .completed resolves; .error fails honestly; a stream that
         ends without either is a retryable failure, never an Unavailable. */
      async function readStream(response, request, provider, body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        const began = Date.now();
        let buffer = "", name = "", lines = [], detail = "", result = null;
        const progress = (data, heartbeat) => {
          const elapsedMs = Number.isFinite(data?.elapsedMs) ? data.elapsedMs : Date.now() - began;
          try { request.onProgress?.({ text: detail, elapsedMs, heartbeat }); } catch { /* A host callback never breaks the stream. */ }
        };
        const dispatch = async () => {
          live(request);
          const type = name || "message", raw = lines.join("\n");
          name = ""; lines = [];
          if (!raw && type === "message") return;
          let data = null;
          try { data = raw ? JSON.parse(raw) : {}; } catch { data = { text: raw }; }
          if (type === "agents.chat.started") { markOnline(false); progress(data, false); }
          else if (type === "agents.chat.progress") {
            const heartbeat = Boolean(data?.heartbeat);
            if (!heartbeat && typeof data?.text === "string" && data.text.trim()) detail = data.text.trim().slice(0, 160);
            progress(data, heartbeat);
          } else if (type === "agents.chat.completed") {
            if (typeof data?.status === "string" && data.status !== "ok") result = { error: failTurn(data, response, provider) };
            else result = { ok: true, detail: await completeTurn(data, request, provider, body) };
          } else if (type === "agents.chat.error") result = { error: failTurn(data, response, provider) };
        };
        const field = line => {
          if (line.startsWith(":")) return;
          const colon = line.indexOf(":");
          const key = colon < 0 ? line : line.slice(0, colon);
          let value = colon < 0 ? "" : line.slice(colon + 1);
          if (value.startsWith(" ")) value = value.slice(1);
          if (key === "event") name = value;
          else if (key === "data") lines.push(value);
        };
        const onAbort = () => { reader.cancel().catch(() => {}); };
        request.signal?.addEventListener("abort", onAbort, { once: true });
        // A CR ends its line at once; skipLf drops the LF of a CRLF even when it arrives first in the next chunk.
        let skipLf = false;
        try {
          for (;;) {
            live(request);
            let chunk;
            try { chunk = await reader.read(); } catch {
              if (request.signal?.aborted) throw stoppedError();
              // The body died mid-stream (connection reset, proxy drop): that is Rail going away, not a turn error.
              markUnavailable("Rail connection dropped at " + root + ". Retry when it is back.");
              throw new Error("Rail connection dropped");
            }
            live(request);
            const { value, done } = chunk;
            buffer += done ? decoder.decode() : decoder.decode(value, { stream: true });
            for (;;) {
              if (skipLf && buffer) { if (buffer[0] === "\n") buffer = buffer.slice(1); skipLf = false; }
              const at = buffer.search(/[\r\n]/);
              if (at < 0) break;
              const line = buffer.slice(0, at);
              if (buffer[at] === "\r") skipLf = true;
              buffer = buffer.slice(at + 1);
              if (line === "") await dispatch(); else field(line);
              if (result) break;
            }
            // Per the SSE spec an unterminated event at EOF is discarded, so a truncated frame never renders half a reply.
            if (result || done) break;
          }
        } finally {
          request.signal?.removeEventListener("abort", onAbort);
          // Always close and unlock the body: after a reply, an error, EOF or a Stop, response.body.locked is false.
          try { await reader.cancel(); } catch { /* Already closed or errored. */ }
          try { reader.releaseLock(); } catch { /* Already released. */ }
        }
        live(request);
        if (result?.error) throw result.error;
        if (!result) throw new Error("Stream closed before reply finished. Retry.");
        return result.detail;
      }
      const transport = {
        name: "rail", baseUrl: root, appId, domain, repoPath, posture,
        models: providers.map(item => item.label),
        get providers() { return providers.map(item => ({ ...item })); },
        providerFor: label => byLabel(label).id,
        // v1.16.2: the model's real context window in tokens, or null for a model Rail does not describe.
        contextWindowFor(label) {
          const want = cleanLabel(label);
          const hit = providers.find(item => item.label === want || item.id === want);
          return Number.isFinite(hit?.context) && hit.context > 0 ? hit.context : null;
        },
        connect(controller, { signal } = {}) {
          chat = controller;
          chat.setStatus("connecting");
          const onSetting = event => {
            const detail = event.detail || {};
            if (detail.type !== "setting" || detail.key !== "model") return;
            const pick = byLabel(detail.value);
            chat.notice(pick.available === false ? pick.label + " is unavailable on Rail" + (pick.reason ? " · " + pick.reason : "") + ". Pick another provider." : "");
          };
          chat.element.addEventListener("evo:chat", onSetting);
          const started = epoch;
          (async () => {
            try {
              const response = await window.fetch(providersUrl, { headers: { Accept: "application/json", ...keeperHeaders }, credentials: "same-origin",
                signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(4000)]) : AbortSignal.timeout(4000) });
              if (!response.ok) throw new Error("Rail returned " + response.status);
              const data = await readJson(response);
              const list = Array.isArray(data) ? data : Array.isArray(data?.providers) ? data.providers : [];
              const seen = new Map(list.filter(item => item?.id).map(item => [String(item.id), item]));
              if (seen.size) {
                // Rail's order wins (default still first); unknown providers keep Rail's label.
                providers = order([...seen.values()].map(info => RAIL_PROVIDERS.find(known => known.id === String(info.id))
                  || { id: String(info.id), label: String(info.name || info.label || info.id), harness: String(info.harness || info.cloudroomProvider || "") })
                  .map(item => {
                    const info = seen.get(item.id);
                    const available = info.available !== false && !/unavail|unconfig|offline|down|error/i.test(String(info.status || ""));
                    const declared = Number(info.contextWindow ?? info.maxContext);
                    return { ...item, ...(Number.isFinite(declared) && declared > 0 ? { context: Math.round(declared) } : {}), available, reason: available ? "" : String(info.reason || info.status || "not configured") };
                  }));
                if (signal?.aborted) return;
                chat.setModels(providers.map(item => item.label), providers[0].label);
              }
              if (epoch !== started) return;
              reachable = true;
              const live = providers.some(item => item.available !== false);
              chat.setStatus(live ? "online" : "unavailable");
              if (!live) chat.notice("Rail is up, but no provider is configured. Replies will fail until one is.");
              else { const pick = byLabel(chat.settings().model); if (pick.available === false) chat.notice(pick.label + " is unavailable on Rail. Pick another provider."); }
            } catch (error) {
              if (signal?.aborted) return;
              providers = providers.map(item => ({ ...item, available: null }));
              if (epoch !== started) return;
              reachable = false;
              chat.setStatus("unavailable");
              chat.notice("Rail is unreachable at " + root + ". Messages will fail until it is back.");
            }
          })();
          return () => { chat?.element.removeEventListener("evo:chat", onSetting); chat = null; };
        },
        async send(request) {
          const provider = byLabel(request.model);
          epoch++;
          /* requestId is per attempt: Rail replays a cached reply for a repeated requestId, so Retry (or a provider switch)
             must not reuse the first attempt's id. sessionId is the topic. */
          const body = {
            appId: request.context?.appId || appId, domain, repoPath: workspaceRoute(request.context?.appId || appId, request.context?.repoPath).repoPath, provider: provider.id, posture,
            prompt: request.text, effort: request.effort, mode: request.mode,
            requestId: railId(request.messageId + "-" + (request.attempt || 1)), sessionId: railId(request.topicId),
            topicId: request.topicId, messageId: request.messageId,
            context: wire(request.context), appContext: appContext(),
            attachments: (request.files || []).map(({ name, size, result }) => ({ name, size, result: result ?? null }))
          };
          // v1.16.2: the pending row shows "Working…" with an elapsed timer from the first moment, stream or not.
          try { request.onProgress?.({ text: "", elapsedMs: 0, heartbeat: false }); } catch { /* A host callback never blocks a send. */ }
          let response;
          try {
            response = await window.fetch(url("/api/v1/agents/chat"), { method: "POST", headers: headers("text/event-stream, application/json"), credentials: "same-origin", body: JSON.stringify(body), signal: request.signal });
          } catch (error) {
            if (request.signal?.aborted) throw error;
            markUnavailable("Rail is unreachable at " + root + ". Retry when it is back.");
            throw new Error("Rail is unreachable");
          }
          const type = String(response.headers?.get?.("content-type") || "").toLowerCase();
          if (response.ok && type.includes("text/event-stream") && typeof response.body?.getReader === "function") {
            announce(request, await readStream(response, request, provider, body));
            return;
          }
          /* JSON: today's Rail and any non-streaming server, unchanged on the wire. The body is read and parsed in two steps,
             so a connection that drops mid-body reads Unavailable while an empty or invalid JSON body still parses to null. */
          let rawText;
          try { rawText = await response.text(); } catch {
            if (request.signal?.aborted) throw stoppedError();
            markUnavailable("Rail connection dropped at " + root + ". Retry when it is back.");
            throw new Error("Rail connection dropped");
          }
          let data = null;
          try { data = JSON.parse(rawText); } catch { data = null; }
          live(request);
          if ([502, 503, 504].includes(response.status) && !(typeof data?.status === "string" && data.status.trim())) {
            // A gateway answered for Rail without a Rail turn body ({}, {"error":"Gateway timeout"}, HTML): Rail itself is down.
            markUnavailable("Rail is unreachable at " + root + " (HTTP " + response.status + "). Retry when it is back.");
            throw new Error("Rail is unreachable (HTTP " + response.status + ")");
          }
          if (!response.ok || (typeof data?.status === "string" && data.status !== "ok")) throw failTurn(data, response, provider);
          const detail = await completeTurn(data, request, provider, body);
          live(request);
          announce(request, detail);
        },
        /* Opens a Cloudroom thread for this app's project. The prompt is the composer draft (else the topic's last ask). */
        async openCloudroom({ prompt = "", context = null, model } = {}) {
          const about = context || chat?.getContext?.() || null;
          const provider = byLabel(model || chat?.settings?.().model);
          const ask = String(prompt || "").trim() || (about ? "Look into " + about.label + (about.summary ? ": " + about.summary : "") : "");
          if (!ask) { chat?.notice("Type a prompt or set a context before opening in Cloudroom."); return { ok: false, reason: "empty" }; }
          const safeTitle = about ? ("Evo · " + String(about.label || "").replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim()).slice(0, 160).trim() : undefined;
          const targetAppId = about?.appId || appId;
          const launch = targetFor(targetAppId);
          /* Rail treats any repoPath other than its default as explicit, so a stale cached override (another tab reset it) or
             a never-loaded one would win over Rail's saved state. Wait for any in-flight write, then run a fresh confirmed GET;
             on a 404, timeout or older Rail the cached override, then the configured repoPath, still apply. */
          if (!about?.repoPath && workspaceBridge.validAppId(targetAppId)) {
            try {
              await workspaceBridge.waitWrites(launch.target, targetAppId, 1500);
              await workspaceBridge.read(launch.target, targetAppId, typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(1500) : undefined);
            } catch { /* Fall back to the cache. */ }
          }
          const route = workspaceRoute(targetAppId, about?.repoPath);
          const body = { appId: targetAppId, domain, repoPath: route.repoPath, provider: provider.id, prompt: ask,
            title: safeTitle, context: wire(about), appContext: appContext() };
          let failure = "";
          try {
            const response = await window.fetch(launch.target.baseUrl + "/api/v1/cloudroom/open", {
              method: "POST", headers: { ...headers(), ...launch.target.keeperHeaders }, credentials: "same-origin", body: JSON.stringify(body), signal: AbortSignal.timeout(10000)
            });
            const data = await readJson(response);
            if (response.ok && data && data.ok !== false) {
              const projectName = String(data.projectName || data.project?.name || data.project || body.appId || "project");
              const threadId = String(data.threadId || data.thread?.id || "");
              const result = { ok: true, projectName, threadId, url: data.url || null, pathSource: typeof data.pathSource === "string" && data.pathSource ? data.pathSource : null, request: body };
              chat?.notice("Opened in Cloudroom · " + projectName + (threadId ? " (" + threadId + ")" : ""));
              try { onCloudroomOpen?.(result); } catch { /* Host callback errors stay with the host. */ }
              return result;
            }
            failure = reasonOf(data, response, provider);
          } catch { failure = "Rail is unreachable"; }
          // Fallback: a PowerShell-safe room-cli line ('' escapes a quote), one line so the Windows launcher keeps it whole.
          /* A saved override starts the pasted thread in that folder: --project with the Cloudroom project Rail matched and
             --environment with its literal path (never collapsing spaces). Without a confirmed project the folder still rides as
             --environment (full path) or in the prompt, and the notice says the project could not be confirmed. */
          const quote = value => "'" + String(value).replace(/\s+/g, " ").replace(/'/g, "''") + "'";
          const quoteArg = value => "'" + String(value).replace(/[\r\n\u0000-\u001f\u007f]+/g, " ").replace(/'/g, "''") + "'";
          const filledText = value => typeof value === "string" && value.trim() !== "";
          const state = route.overridePath ? route.state : null;
          const matched = state?.project?.matched === true && filledText(state.project.projectId) ? String(state.project.projectId) : "";
          const fullPath = [state?.project?.workspacePath, state?.override?.workspacePath, state?.effectiveWorkspacePath]
            .find(value => filledText(value) && /^[A-Za-z]:[\\/]/.test(value)) || "";
          const environment = matched ? (fullPath || route.overridePath) : fullPath;
          const shownPath = about?.repoPath || (environment ? "" : route.overridePath);
          const line = (about ? "[About: " + about.label + (shownPath ? " · " + shownPath : "") + "] " : shownPath ? "[Workspace: " + shownPath + "] " : "") + ask;
          const snippet = "room-cli thread spawn --project " + quoteArg(matched || body.appId || body.repoPath || "Personal")
            + (environment ? " --environment " + quoteArg(environment) : "") + " --provider " + (provider.harness || provider.id)
            + " --model " + provider.id + " --prompt " + quote(line);
          const unconfirmed = route.overridePath && !matched ? " Rail could not confirm the override folder's Cloudroom project." : "";
          const copied = await clip(snippet);
          chat?.notice(failure + "." + unconfirmed + " " + (copied ? "Copied a room-cli command to paste instead." : "Clipboard is blocked; run: " + snippet));
          const result = { ok: false, reason: failure, fallback: snippet, copied, request: body };
          try { onCloudroomOpen?.(result); } catch { /* Host callback errors stay with the host. */ }
          return result;
        }
      };
      transport.actions = [{ id: "cloudroom", label: "Open in Cloudroom", icon: "launch", title: "Open this ask as a Cloudroom thread in this app's project",
        run: ({ prompt, context, model }) => transport.openCloudroom({ prompt, context, model }) }];
      return transport;
    }

    // One host holds one chat: mounting again destroys the earlier controller first.
    const mountedChats = new WeakMap();
    function mount(host, options = {}) {
      if (!host || typeof host.appendChild !== "function") return null;
      mountedChats.get(host)?.destroy();
      const transport = options.transport || {};
      // A transport may bring its own model list (Evo.railTransport lists the four providers); explicit options still win.
      const opts = { ...DEFAULTS, ...(Array.isArray(transport.models) && transport.models.length ? { models: [...transport.models] } : {}), ...options };
      /* v1.15.0: data-transport says what actually answers. No send() means the built-in demo replies, so the chat never claims
         a live backend; a host transport declares its name (Evo.railTransport is "rail"), else it is "custom". */
      const transportName = typeof transport.send !== "function" ? "demo"
        : String(transport.name || "custom").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 24) || "custom";
      const demo = transportName === "demo";
      let about = null;
      const life = new AbortController();
      let disconnect = null;
      const store = (key, value) => {
        try {
          const name = "evo.chat:" + opts.app + ":" + key;
          if (value === undefined) return window.localStorage.getItem(name);
          if (value === null) window.localStorage.removeItem(name); else window.localStorage.setItem(name, value);
        } catch { /* Storage can be blocked; the chat still works for the session. */ }
        return null;
      };
      const showMode = options.showMode ?? (transportName !== "rail");
      let saved = {};
      try { saved = JSON.parse(store("settings") || "{}") || {}; } catch { saved = {}; }
      const savedModel = saved.model === "Gemini 4 Neon (High)" ? "Gemini 4 Neon" : saved.model;
      const settings = {
        model: opts.models.includes(savedModel) ? savedModel : opts.models[0],
        effort: opts.efforts.includes(saved.effort) ? saved.effort : opts.efforts[Math.min(2, opts.efforts.length - 1)],
        mode: opts.modes.includes(saved.mode) ? saved.mode : opts.modes[0],
        autoExpand: saved.autoExpand === true, fs: [12, 13, 14, 16].includes(saved.fs) ? saved.fs : 13, enterSends: saved.enterSends !== false
      };
      const saveSettings = () => store("settings", JSON.stringify(settings));
      /* v1.16.2 real context windows: an explicit context.max wins, else the transport's window for the chosen model
         (Evo.railTransport: 1M Gemini 4 Neon and Claude Opus 5.5, 2M Grok 4.7, 400k Codex GPT-6.2 Sol), else 200k. */
      const contextMax = () => {
        const explicit = Number(opts.context?.max);
        if (Number.isFinite(explicit) && explicit > 0) return explicit;
        let fromTransport = null;
        try { fromTransport = Number(transport.contextWindowFor?.(settings.model)); } catch { fromTransport = null; }
        return Number.isFinite(fromTransport) && fromTransport > 0 ? fromTransport : DEFAULT_CONTEXT;
      };
      // A live Rail session starts at 0 tokens; the 12k baseline is only the demo's sample system prompt.
      const baseUsed = () => opts.context?.used != null ? safeCount(opts.context.used) : transportName === "rail" ? 0 : 12000;
      /* v1.16.2 real Rail history: with no explicit history, a Rail chat keeps this app's topics in localStorage
         (evo.chat:<app>:topics, schema-checked, newest 50) instead of seeding the demo's sample topics. */
      const persist = transportName === "rail" && !options.history;
      const TOPIC_CAP = 50;
      // Reserved prototype keys are never topic ids, even though they match the id pattern.
      const RESERVED = new Set(["__proto__", "constructor", "prototype"]);
      const validId = value => typeof value === "string" && /^[A-Za-z0-9._-]{1,128}$/.test(value) && !RESERVED.has(value);
      const tally = value => Math.round(safeCount(value));
      // A topic is worth keeping once it has a turn, a manual title, a pin or an archive; a fresh auto-titled one is not.
      const keepable = item => item.turns > 0 || !item.autoTitle || item.pinned || item.archived;
      const oneLine = (value, size) => typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, size) : "";
      function loadTopics() {
        let raw = null;
        try { raw = JSON.parse(store("topics") || "null"); } catch { raw = null; }
        const seen = new Set();
        try { return readTopics(raw, seen); } catch { return []; }
      }
      function readTopics(raw, seen) {
        return (Array.isArray(raw) ? raw : []).filter(item => item && typeof item === "object" && validId(item.id) && !seen.has(item.id) && seen.add(item.id)
          && oneLine(item.title, 200))
          .map(item => ({
            id: item.id, title: oneLine(item.title, 200), sub: oneLine(item.sub, 200), updated: Number.isFinite(item.updated) && item.updated > 0 ? item.updated : Date.now(),
            pinned: item.pinned === true, archived: item.archived === true, turns: tally(item.turns), tokens: tally(item.tokens), autoTitle: item.autoTitle === true,
            about: cleanAbout(item.about)
          }))
          .filter(keepable)
          .sort((a, b) => b.updated - a.updated).slice(0, TOPIC_CAP);
      }
      const record = ({ id: key, title, sub, updated, pinned, archived, turns, tokens, autoTitle, about: last }) =>
        ({ id: key, title, sub, updated, pinned, archived, turns, tokens, autoTitle: Boolean(autoTitle), ...(last ? { about: cleanAbout(last) } : {}) });
      /* Field-level saves: each action marks the fields it owns (touch), and a save applies only those onto the latest stored
         record. A stale tab's ordinary turn never undoes another tab's newer rename, pin, archive or wrap summary. */
      const touch = (item, ...fields) => { if (!persist || !item) return; item.dirty ||= new Set(); for (const field of fields) item.dirty.add(field); };
      function saveTopics(...changed) {
        if (!persist || destroyed) return;
        const list = new Map(loadTopics().map(item => [item.id, record(item)]));
        for (const item of changed) {
          if (!item || !validId(item.id)) continue;
          const dirty = item.dirty || new Set();
          item.dirty = null;
          const stored = list.get(item.id);
          let next = record(item);
          if (stored) {
            next = { ...stored };
            if (dirty.has("title")) { next.title = item.title; next.autoTitle = Boolean(item.autoTitle); }
            else if (dirty.has("autoLock")) {
              // A first message locks the auto title, but never over a title another tab already set by hand (or locked first).
              if (stored.autoTitle) { next.title = item.title; next.autoTitle = false; }
              else { item.title = stored.title; item.autoTitle = false; }
            }
            if (dirty.has("pinned")) next.pinned = item.pinned;
            if (dirty.has("archived")) { next.archived = item.archived; next.updated = Math.max(stored.updated, item.updated); }
            if (dirty.has("summary")) next.sub = item.sub;
            if (dirty.has("turn")) {
              // A committed turn adds its own delta to the latest stored counts, so two tabs' turns both count; its
              // "N turns" line never replaces an archived topic's wrap summary.
              next.turns = stored.turns + (item.delta?.turns || 0);
              next.tokens = stored.tokens + (item.delta?.tokens || 0);
              next.updated = Math.max(stored.updated, item.updated);
              if (!stored.archived && !dirty.has("summary")) next.sub = item.sub === "Stopped" ? "Stopped" : next.turns + (next.turns === 1 ? " turn" : " turns");
            }
            if (dirty.has("reset")) { next.turns = item.turns; next.tokens = item.tokens; }
            if (dirty.has("about")) { if (item.about) next.about = cleanAbout(item.about); else delete next.about; }
          }
          item.delta = null;
          // This chat now shows the merged counts (its own turns plus any another tab added).
          if (stored && dirty.has("turn") && !dirty.has("reset")) { item.turns = next.turns; item.tokens = next.tokens; }
          if (keepable(next)) list.set(item.id, next); else list.delete(item.id);
        }
        const keep = [...list.values()].sort((a, b) => b.updated - a.updated).slice(0, TOPIC_CAP);
        store("topics", keep.length ? JSON.stringify(keep) : null);
      }
      const now = Date.now();
      const topics = persist
        ? loadTopics().map(item => ({ ...item, status: "idle", base: baseUsed(), prompts: [], allowed: new Set(), thread: null, restored: true }))
        : (opts.history || seedHistory(now)).map(item => ({
          id: item.id || uid("evo"), title: item.title || "Untitled topic", sub: item.sub || "", updated: item.updated || now,
          pinned: Boolean(item.pinned), archived: Boolean(item.archived), status: item.status || "idle",
          // The demo's 4 turns and 9k tokens fill in only a missing value; an explicit 0, NaN or negative reads as 0.
          turns: item.turns === undefined ? 4 : tally(item.turns), tokens: item.tokens === undefined ? 9000 : tally(item.tokens), base: 12000, prompts: [], allowed: new Set(), thread: null, seeded: true, autoTitle: false
        }));
      let wrapping = null;
      // Set when a storage sync skipped a topic with a turn in flight; the sync re-runs once that turn settles.
      let pendingStoreSync = false;
      let topic = null;
      let busy = null;
      let forced = "online";
      let pending = 0;
      let unread = 0;
      let launcherUnread = 0;
      let historyOpen = false;
      let showArchived = false;
      let menuAnchor = null;
      let slashIndex = 0;
      let recognition = null;
      let recTimer = 0;
      let dragDepth = 0;
      let panel = null;
      let launcher = null;
      let destroyed = false;
      const queue = [];
      const attachments = [];
      const urls = new Set();
      const pendingCards = new Set();
      // Every deferred callback goes through later() so destroy() can cancel it and nothing runs after teardown.
      const timers = new Set();
      const later = (fn, ms = 0) => {
        const timer = setTimeout(() => { timers.delete(timer); if (!destroyed) fn(); }, ms);
        timers.add(timer);
        return timer;
      };
      const id = uid("evo-chat");
      const inPanel = () => root.closest(".evo-sidepanel, .evo-app__drawer");
      const statusDot = '<i class="evo-chat__dot" aria-hidden="true"></i>';
      const mark = opts.mark || markSvg;

      const root = document.createElement("section");
      root.className = "evo-chat";
      root.id = id;
      root.dataset.layout = ["docked", "page", "launcher"].includes(opts.layout) ? opts.layout : "docked";
      root.dataset.look = opts.look === "sheet" ? "sheet" : "deck";
      root.dataset.transport = transportName;
      root.setAttribute("aria-label", opts.product);
      root.style.setProperty("--chat-fs", settings.fs + "px");
      const iconKey = (act, name, label, extra = "") => '<button type="button" class="evo-chat__icon" data-chat="' + act + '" aria-label="' + esc(label) + '" title="' + esc(label) + '"' + extra + ">" + glyph(name) + "</button>";
      const choice = (label, key, list) => '<label class="evo-chat__field"><span>' + label + '</span><select class="evo-select" data-chat-setting="' + key + '">'
        + list.map(value => "<option" + (value === settings[key] ? " selected" : "") + ">" + esc(value) + "</option>").join("") + "</select></label>";
      const toggle = (key, label, hint) => '<div class="evo-chat__switch-row"><span><strong>' + label + "</strong><small>" + hint + '</small></span><button type="button" class="evo-chat__switch" role="switch" data-chat-switch="' + key + '" aria-checked="' + settings[key] + '" aria-label="' + label + '"><i></i></button></div>';
      root.innerHTML = '<header class="evo-chat__head">'
        + '<div class="evo-chat__bar"><span class="evo-chat__agent">' + mark + statusDot + "</span>"
        + '<h2 class="evo-chat__title evo-sidepanel__title" id="' + id + '-title"><button type="button" class="evo-chat__topic" data-chat="rename" title="Rename topic"></button></h2>'
        + '<div class="evo-chat__tools"><button type="button" class="evo-chat__icon evo-chat__new" data-chat="new" aria-keyshortcuts="Control+Shift+O" title="New topic (Ctrl+Shift+O)" aria-label="New topic">' + glyph("plus") + "</button>"
        + '<button type="button" class="evo-chat__icon evo-chat__wrap" data-chat="wrap" aria-label="Wrap and archive topic" title="Wrap &amp; archive — save decisions/lessons to Brain &amp; project, then archive" disabled>' + glyph("wrap") + "</button>"
        + '<span class="evo-chat__hist-wrap">' + iconKey("history", "history", "History (Ctrl+K)", ' aria-keyshortcuts="Control+K" aria-expanded="false"') + '<i class="evo-chat__hist-badge" hidden></i></span>'
        + iconKey("wide", "wide", "Wide panel", ' aria-pressed="false"')
        + iconKey("settings", "settings", "Chat settings", ' popovertarget="' + id + '-settings" aria-haspopup="dialog"')
        + iconKey("close", "close", "Close assistant") + "</div></div>"
        + '<div class="evo-chat__strip"><span class="evo-chat__state" role="status">' + statusDot + '<b></b></span><span class="evo-chat__model"></span><span class="evo-chat__count"></span></div></header>'
        + '<div class="evo-chat__body">'
        + '<aside class="evo-chat__history" aria-label="Topic history" hidden><div class="evo-chat__history-head">'
        + '<button type="button" class="evo-chat__icon evo-chat__back" data-chat="back" aria-label="Back to the chat" title="Back (Esc)">' + glyph("back") + "</button>"
        + '<input type="search" class="evo-input evo-chat__search" placeholder="Search topics" aria-label="Search topics" autocomplete="off">'
        + '</div><div class="evo-chat__history-list"></div><label class="evo-chat__archived"><input type="checkbox" class="evo-latch" data-chat-archived> Show archived</label></aside>'
        + '<div class="evo-chat__main"><div class="evo-chat__stream" role="log" aria-live="polite" aria-relevant="additions" tabindex="-1"><div class="evo-chat__col"></div></div>'
        + '<div class="evo-chat__float"><button type="button" class="evo-chat__jump" data-chat="jump" hidden>' + glyph("chevron", 14) + 'Jump to latest<span class="evo-chat__jump-n" hidden></span></button></div>'
        + '<p class="evo-chat__offline" role="status" hidden><i class="evo-led evo-led--caution"></i>You are offline. Messages wait here and you can retry them when the connection returns.</p>'
        + '<p class="evo-chat__notice" role="status" hidden></p>'
        + '<div class="evo-chat__queue" hidden><span class="evo-chat__queue-n"></span><button type="button" class="evo-chat__link" data-chat="queue-edit">Edit</button><button type="button" class="evo-chat__icon evo-chat__icon--sm" data-chat="queue-clear" aria-label="Cancel queued messages" title="Cancel queued">' + glyph("x", 14) + "</button></div>"
        + '<form class="evo-chat__composer" novalidate><div class="evo-chat__console">'
        // v1.15.0 lead row: the context pill on the left, transport actions (Open in Cloudroom) on the right, above the input.
        + '<div class="evo-chat__lead"' + (Array.isArray(transport.actions) && transport.actions.length ? "" : " hidden") + '><div class="evo-chat__about" hidden></div>'
        + (Array.isArray(transport.actions) ? transport.actions.map((action, index) => '<button type="button" class="evo-chat__chip evo-chat__action" data-chat-action="' + index + '"'
          + (action.title ? ' title="' + esc(action.title) + '"' : "") + ">" + glyph(action.icon || "launch", 14) + "<span>" + esc(action.label || "Action") + "</span></button>").join("") : "")
        + '</div><ul class="evo-chat__atts" aria-label="Attachments" hidden></ul>'
        + '<div class="evo-chat__rec" hidden><i class="evo-chat__rec-dot" aria-hidden="true"></i><span>Listening</span><span class="evo-chat__rec-bar" aria-hidden="true"><i></i></span><span class="evo-chat__rec-time">0:00</span><button type="button" class="evo-chat__link" data-chat="mic">Stop</button></div>'
        + '<div class="evo-chat__row"><textarea class="evo-chat__input" rows="1" aria-label="Message the assistant" placeholder="Ask, or type / for commands" aria-autocomplete="list" aria-controls="' + id + '-slash" aria-expanded="false"></textarea>'
        + iconKey("mic", "mic", "Dictate") + "</div>"
        + '<div class="evo-chat__tray">' + iconKey("attach", "clip", "Attach files") + '<input type="file" multiple hidden class="evo-chat__file" tabindex="-1">'
        + '<button type="button" class="evo-chat__chip" data-chat-menu="model" aria-haspopup="menu"></button><button type="button" class="evo-chat__chip" data-chat-menu="effort" aria-haspopup="menu"></button>'
        + (showMode ? '<button type="button" class="evo-chat__chip" data-chat-menu="mode" aria-haspopup="menu"></button>' : "")
        + '<span class="evo-chat__ring" role="img"><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="8" /><circle cx="10" cy="10" r="8" class="evo-chat__ring-fill" pathLength="100" /></svg><b></b></span>'
        + '<button type="submit" class="evo-chat__send" data-chat="send" aria-label="Send" title="Send (Enter)">' + glyph("up") + "</button></div></div>"
        + '<div class="evo-chat__slash" role="listbox" id="' + id + '-slash" aria-label="Commands" hidden></div></form></div></div>'
        + '<div class="evo-chat__drop" hidden><span>' + glyph("upload", 20) + "Drop files to attach</span></div>"
        + '<div class="evo-chat__pop evo-chat__settings" id="' + id + '-settings" popover="auto" role="dialog" aria-label="Chat settings">'
        + '<h3>Chat settings</h3>' + choice("Default model", "model", opts.models) + choice("Effort", "effort", opts.efforts) + choice("Mode", "mode", opts.modes)
        + toggle("autoExpand", "Auto-expand thinking and tools", "Keep reasoning and tool steps open")
        + '<div class="evo-chat__field"><span id="' + id + '-fs">Text size</span><div class="evo-chat__seg" role="group" aria-labelledby="' + id + '-fs">'
        + [12, 13, 14, 16].map(size => '<button type="button" data-chat-fs="' + size + '" aria-pressed="' + (size === settings.fs) + '">' + size + "</button>").join("") + "</div></div>"
        + toggle("enterSends", "Enter sends", "Off: Ctrl+Enter sends and Enter adds a line")
        + '<div class="evo-chat__field"><span>Context</span><div class="evo-chat__meter"><i></i></div><span class="evo-chat__meter-text"></span></div>'
        + '<div class="evo-chat__session"><span>Session</span><code></code><button type="button" class="evo-chat__link" data-chat="copy-session">Copy</button></div></div>'
        + '<div class="evo-chat__pop evo-chat__menu" popover="auto" role="menu" id="' + id + '-menu"></div>'
        + '<div class="evo-chat__pop evo-chat__source" popover="auto" role="dialog" id="' + id + '-source" aria-label="Source"></div>';

      const $ = selector => root.querySelector(selector);
      const stream = $(".evo-chat__stream"), col = $(".evo-chat__col"), input = $(".evo-chat__input"), form = $(".evo-chat__composer");
      const settingsPop = $(".evo-chat__settings"), menu = $(".evo-chat__menu"), sourcePop = $(".evo-chat__source"), slash = $(".evo-chat__slash");
      const historyEl = $(".evo-chat__history"), list = $(".evo-chat__history-list"), search = $(".evo-chat__search");
      const sendKey = $(".evo-chat__send"), jump = $(".evo-chat__jump"), fileInput = $(".evo-chat__file");
      /* evo:chat always reaches the original host (React's onEvent listens there). When the launcher moves the chat out of
         the host, the host gets the one bubbling event and the chat root and its panel get a local, non-bubbling copy. */
      const fire = (type, detail = {}) => {
        if (destroyed) return;
        const payload = { type, ...detail };
        if (host.contains(root)) { emit(root, "evo:chat", payload); return; }
        for (const node of new Set([root, panel].filter(Boolean))) node.dispatchEvent(new CustomEvent("evo:chat", { bubbles: false, detail: payload }));
        emit(host, "evo:chat", payload);
      };
      host.appendChild(root);

      /* ---------- Popovers: native popover="auto" in the top layer, anchored to their key ---------- */
      const popOpen = pop => pop.matches?.(":popover-open") || (!pop.hidden && pop.dataset.open === "true");
      function showPop(pop, anchor, align = "end") {
        try { pop.showPopover(); } catch { pop.dataset.open = "true"; }
        placePop(pop, anchor, align);
      }
      function hidePop(pop) { try { pop.hidePopover(); } catch { delete pop.dataset.open; } }
      function placePop(pop, anchor, align = "end") {
        if (!anchor?.getBoundingClientRect) return;
        const a = anchor.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
        let top = a.bottom + 6;
        if (top + h > innerHeight - 8 && a.top - 6 - h > 8) top = a.top - 6 - h;
        const left = Math.max(8, Math.min(align === "end" ? a.right - w : a.left, innerWidth - w - 8));
        pop.style.top = Math.max(8, Math.min(top, innerHeight - h - 8)) + "px";
        pop.style.left = left + "px";
      }
      settingsPop.addEventListener("toggle", event => {
        if (event.newState === "open") { syncSettings(); placePop(settingsPop, $('[data-chat="settings"]')); }
      });
      menu.addEventListener("toggle", event => {
        if (event.newState === "closed" && menuAnchor?.isConnected && (menu.contains(document.activeElement) || document.activeElement === document.body)) menuAnchor.focus({ preventScroll: true });
        if (event.newState === "closed") menuAnchor?.setAttribute("aria-expanded", "false");
      });

      /* ---------- Topics ---------- */
      function makeTopic(fields = {}) {
        // autoTitle: a "New topic" follows the context pill until its first message, and never after a manual rename.
        const item = { id: uid("evo"), title: "New topic", sub: "", updated: Date.now(), pinned: false, archived: false, status: "idle", turns: 0, tokens: 0,
          base: baseUsed(), prompts: [], allowed: new Set(), thread: null, autoTitle: !fields.title, ...fields };
        topics.unshift(item);
        return item;
      }
      function threadOf(item) {
        if (item.thread) return item.thread;
        item.thread = document.createElement("div");
        item.thread.className = "evo-chat__thread";
        if (item.seeded) {
          item.thread.append(userTurn({ text: item.title, time: new Date(item.updated - 60000) }).el);
          const turn = assistantTurn(item.title);
          turn.text = "Resumed **" + item.title + "**. " + (item.sub ? item.sub + "." : "") + " Ask a follow-up, or use `evo resume " + item.id + "` from a terminal.";
          item.thread.append(turn.el);
          renderText(turn, false);
          finishTurn(turn, { seconds: 2.1, tokens: 420, quiet: true });
        } else if (item.restored && item.turns) {
          // Only the topic's metadata is kept in this browser, so the resumed thread says so instead of inventing old turns.
          const note = document.createElement("p");
          note.className = "evo-chat__receipt evo-chat__resumed";
          const sub = /^\d+ turns?$/.test(item.sub) ? "" : item.sub;
          note.textContent = "Resumed · " + item.turns + (item.turns === 1 ? " turn" : " turns") + " so far" + (sub ? " · " + sub : "") + ". Earlier messages are not stored in this browser.";
          item.thread.append(note);
        }
        return item.thread;
      }
      function selectTopic(item) {
        if (topic && topic !== item) { topic.draft = input.value; }
        topic = item;
        const thread = threadOf(item);
        col.replaceChildren(thread);
        if (!thread.querySelector(".evo-chat__user, .evo-chat__turn")) thread.prepend(welcome());
        input.value = store("draft:" + item.id) || "";
        autosize();
        syncHead();
        syncComposer();
        stickBottom(true);
      }
      function newTopic() {
        if (topic && !topic.turns && !topic.archived && !topic.thread?.querySelector(".evo-chat__user")) { selectTopic(topic); input.focus(); return topic; }
        const item = makeTopic(about?.label ? { title: contextTitle(about.label), autoTitle: true } : {});
        selectTopic(item);
        closeHistory(false);
        input.focus();
        fire("topic", { id: item.id });
        return item;
      }
      function welcome() {
        const box = document.createElement("div");
        box.className = "evo-chat__welcome";
        box.innerHTML = '<p class="evo-chat__hello">' + esc(opts.welcome) + '</p><p class="evo-chat__lede">' + (demo ? "Demo mode · replies are built-in samples. No live AI backend is connected." : esc(opts.product) + " reads this app's context. Pick a starter or type below.") + "</p>"
          + '<div class="evo-chat__starters">' + opts.starters.slice(0, 4).map((starter, index) => '<button type="button" class="evo-chat__starter" data-chat-starter="' + index + '">'
            + '<span class="evo-chat__starter-icon">' + glyph(starter.icon || "spark") + "</span><span><strong>" + esc(starter.title) + "</strong><small>" + esc(starter.sub || "") + "</small></span></button>").join("") + "</div>";
        return box;
      }

      /* ---------- Header, status and counters ---------- */
      function displayStatus() {
        if (forced === "offline") return "offline";
        if (pending) return "waiting";
        if (busy) return "thinking";
        return forced;
      }
      function syncHead() {
        const status = displayStatus();
        root.dataset.status = status;
        $(".evo-chat__topic").textContent = topic.title;
        $(".evo-chat__topic").setAttribute("aria-label", "Rename topic: " + topic.title);
        // Demo mode never reads "Online": nothing live is answering.
        $(".evo-chat__state b").textContent = demo && status === "online" ? "Demo · sample replies" : STATUS_TEXT[status];
        $(".evo-chat__model").textContent = settings.model + " · " + settings.effort;
        $(".evo-chat__count").textContent = topic.turns + (topic.turns === 1 ? " turn" : " turns") + " · " + kilo(topic.tokens) + " tok";
        $('[data-chat="wrap"]').disabled = topic.turns === 0 || topic.archived || Boolean(busy) || Boolean(wrapping);
        $(".evo-chat__offline").hidden = status !== "offline";
        const others = topics.some(item => item !== topic && !item.archived && (item.status === "working" || item.status === "waiting"));
        $(".evo-chat__hist-badge").hidden = !others;
        const panelHost = inPanel();
        const wide = $('[data-chat="wide"]'), close = $('[data-chat="close"]');
        wide.hidden = !panelHost && !opts.onWide;
        close.hidden = !panelHost && !opts.onClose;
        wide.toggleAttribute("data-evo-panel-wide", Boolean(panelHost));
        close.toggleAttribute("data-evo-panel-close", Boolean(panelHost));
        if (panelHost) wide.setAttribute("aria-pressed", String(panelHost.getAttribute("data-size") === "wide"));
        if (launcher) {
          launcher.dataset.status = status;
          const badge = launcher.querySelector(".evo-chat__badge");
          badge.hidden = !launcherUnread;
          badge.textContent = launcherUnread > 9 ? "9+" : String(launcherUnread);
          launcher.setAttribute("aria-label", "Open " + opts.name + (launcherUnread ? ", " + launcherUnread + " unread" : ""));
        }
        syncRing();
        if (historyOpen || root.hasAttribute("data-split")) renderHistory();
      }
      function contextUsed() { return Math.min(contextMax(), safeCount(topic.base) + safeCount(topic.tokens)); }
      function syncRing() {
        const max = contextMax(), used = contextUsed(), pct = Math.round(used / max * 100);
        const ring = $(".evo-chat__ring");
        ring.dataset.level = pct >= 95 ? "negative" : pct >= 80 ? "caution" : "ok";
        ring.querySelector(".evo-chat__ring-fill").style.strokeDasharray = pct + " 100";
        ring.querySelector("b").textContent = pct + "%";
        const label = "Context " + pct + "% · " + kilo(used) + " of " + kilo(max) + " tokens";
        ring.setAttribute("aria-label", label);
        ring.title = label;
        $(".evo-chat__meter i").style.width = pct + "%";
        $(".evo-chat__meter").dataset.level = ring.dataset.level;
        $(".evo-chat__meter-text").textContent = pct + "% · " + kilo(used) + " / " + kilo(max);
        $(".evo-chat__session code").textContent = topic.id;
      }
      function syncSettings() {
        for (const select of root.querySelectorAll("[data-chat-setting]")) select.value = settings[select.dataset.chatSetting];
        for (const button of root.querySelectorAll("[data-chat-switch]")) button.setAttribute("aria-checked", String(settings[button.dataset.chatSwitch]));
        for (const button of root.querySelectorAll("[data-chat-fs]")) button.setAttribute("aria-pressed", String(Number(button.dataset.chatFs) === settings.fs));
        syncRing();
      }
      function syncComposer() {
        for (const chip of root.querySelectorAll("[data-chat-menu]")) {
          const key = chip.dataset.chatMenu;
          chip.innerHTML = "<span>" + esc(settings[key]) + "</span>" + glyph("chevron", 12);
          chip.setAttribute("aria-label", key[0].toUpperCase() + key.slice(1) + ": " + settings[key]);
        }
        const streaming = Boolean(busy);
        sendKey.innerHTML = glyph(streaming ? "stop" : "up");
        sendKey.dataset.chat = streaming ? "stop" : "send";
        sendKey.type = streaming ? "button" : "submit";
        sendKey.setAttribute("aria-label", streaming ? "Stop (Esc)" : "Send");
        sendKey.title = streaming ? "Stop (Esc)" : settings.enterSends ? "Send (Enter)" : "Send (Ctrl+Enter)";
        const queueBar = $(".evo-chat__queue");
        queueBar.hidden = !queue.length;
        $(".evo-chat__queue-n").textContent = queue.length + " queued";
        stream.setAttribute("aria-busy", String(streaming));
        syncHead();
      }
      function setStatus(status) {
        if (!STATUS_TEXT[status]) return false;
        forced = status;
        syncHead();
        fire("status", { status: displayStatus() });
        // Back online with prompts still waiting (none ever stay stranded): the queue resumes at once.
        if (status !== "offline") drain();
        return true;
      }

      /* ---------- Turns ---------- */
      function userTurn({ text, time = new Date(), files = [], state = "sent" }) {
        const el = document.createElement("article");
        el.className = "evo-chat__user";
        el.dataset.state = state;
        el.innerHTML = '<header class="evo-chat__meta"><span>You · <time class="evo-chat__mono">' + clock(time) + '</time></span><span class="evo-chat__note"></span></header>'
          + '<div class="evo-chat__utext"></div>'
          + (files.length ? '<ul class="evo-chat__uatts">' + files.map(file => "<li>" + (file.url ? '<img src="' + esc(file.url) + '" alt="' + esc(file.name) + '">' : glyph("file", 14))
            + "<span>" + esc(file.name) + '</span><span class="evo-chat__mono">' + bytes(file.size) + "</span></li>").join("") + "</ul>" : "")
          + '<div class="evo-chat__uacts">' + iconKey("edit-turn", "edit", "Edit message") + iconKey("copy-turn", "copy", "Copy message") + "</div>";
        el.querySelector(".evo-chat__utext").textContent = text;
        const turn = { el, text, files, attempts: 0, id: uid("msg"), owner: topic, topicId: topic?.id };
        el._chat = turn;
        noteUser(turn, state);
        return turn;
      }
      function noteUser(turn, state, reason = "") {
        turn.el.dataset.state = state;
        const note = turn.el.querySelector?.(".evo-chat__note");
        if (!note) return;
        note.innerHTML = state === "queued" ? "Queued · sends after this reply"
          : state === "failed" ? '<span class="evo-chat__bad">Not sent' + (reason ? " · " + esc(reason) : "") + '</span><button type="button" class="evo-chat__link" data-chat="retry">Retry</button>' : "";
      }
      function assistantTurn(prompt) {
        const el = document.createElement("article");
        el.className = "evo-chat__turn";
        el.setAttribute("aria-label", opts.name + " reply");
        el.innerHTML = '<div class="evo-chat__steps"></div><div class="evo-chat__md"></div><div class="evo-chat__cards"></div>'
          + '<button type="button" class="evo-chat__fold" data-chat="fold" aria-expanded="false" hidden>Show more</button>'
          + '<footer class="evo-chat__acts" hidden>' + iconKey("copy-md", "copy", "Copy markdown") + iconKey("regen", "refresh", "Regenerate")
          + iconKey("up", "thumbUp", "Good reply", ' aria-pressed="false"') + iconKey("down", "thumbDown", "Poor reply", ' aria-pressed="false"')
          + '<span class="evo-chat__tag" hidden></span><span class="evo-chat__timing evo-chat__mono"></span></footer>';
        const turn = { el, prompt, text: "", cites: [], tools: new Map(), think: null, started: performance.now(), tokens: 0, closed: false, frame: 0 };
        el._chat = turn;
        return turn;
      }
      /* The stream follows new content while the reader is pinned to the bottom; only the reader's own scroll unpins it,
         so a table or code block that lands in one frame never strands the view. */
      let pinned = true;
      function stickBottom(force = false) {
        if (force) pinned = true;
        if (pinned) { stream.scrollTop = stream.scrollHeight; unread = 0; }
        else if (busy) unread++;
        syncJump();
      }
      function syncJump() {
        const away = stream.scrollHeight - stream.scrollTop - stream.clientHeight;
        jump.hidden = pinned || away <= 180;
        if (jump.hidden) unread = 0;
        const n = jump.querySelector(".evo-chat__jump-n");
        n.hidden = !unread;
        n.textContent = unread > 99 ? "99+" : String(unread);
      }
      function renderText(turn, live = true) {
        let html = markdown(turn.text, turn.cites);
        if (live) html = html.endsWith("</p>") ? html.slice(0, -4) + '<span class="evo-chat__caret" aria-hidden="true"></span></p>' : html + '<span class="evo-chat__caret" aria-hidden="true"></span>';
        const md = turn.el.querySelector(".evo-chat__md");
        // Streaming replaces the Markdown DOM. Restore the reader's place in each table.
        const positions = [...md.querySelectorAll(".evo-chat__table")].map(table => ({ left: table.scrollLeft, focused: table === document.activeElement }));
        md.innerHTML = html;
        if (positions.some(({ left, focused }) => left || focused)) {
          md.querySelectorAll(".evo-chat__table").forEach((table, index) => {
            const position = positions[index];
            if (!position) return;
            if (position.focused) table.focus({ preventScroll: true });
            if (position.left) table.scrollLeft = position.left;
          });
        }
      }
      function queueRender(turn) {
        if (turn.frame) return;
        turn.frame = requestAnimationFrame(() => { turn.frame = 0; if (!turn.closed) { renderText(turn, true); stickBottom(); } });
      }
      function thinkBlock(turn) {
        if (turn.think) return turn.think;
        const el = document.createElement("details");
        el.className = "evo-chat__think evo-chat__step";
        el.open = settings.autoExpand;
        el.innerHTML = '<summary><span class="evo-chat__chev">' + glyph("right", 14) + '</span><span class="evo-chat__step-icon">' + glyph("spark", 14) + '</span><span class="evo-chat__think-label is-live">Thinking</span><span class="evo-chat__mono evo-chat__think-n"></span></summary><div class="evo-chat__think-body"></div>';
        turn.el.querySelector(".evo-chat__steps").append(el);
        turn.think = { el, text: "", tokens: 0, started: performance.now(), done: false };
        return turn.think;
      }
      function endThinking(turn) {
        const think = turn.think;
        if (!think || think.done) return;
        think.done = true;
        const seconds = Math.max(1, Math.round((performance.now() - think.started) / 1000));
        const label = think.el.querySelector(".evo-chat__think-label");
        label.classList.remove("is-live");
        label.textContent = "Thought for";
        think.el.querySelector(".evo-chat__think-n").textContent = seconds + "s";
        think.el.open = settings.autoExpand;
      }
      /* v1.16.2 live progress row: "Working… 14s · Reading case history" while a transport reports request.onProgress.
         Text is set with textContent only; the clock ticks on its own each second and the row leaves when the reply lands. */
      function progressRow(turn, info = {}) {
        if (turn.closed || destroyed) return;
        let live = turn.live;
        if (!live) {
          const el = document.createElement("p");
          el.className = "evo-chat__live";
          el.setAttribute("role", "status");
          // The ticking clock is aria-hidden so the status region announces the step, not every second.
          el.innerHTML = '<span class="evo-chat__live-icon">' + glyph("spark", 14) + '</span><span class="evo-chat__live-text">Working…<span class="evo-chat__live-clock" aria-hidden="true"></span><span class="evo-chat__live-detail"></span></span>';
          turn.el.querySelector(".evo-chat__steps").before(el);
          live = turn.live = { el, text: "", since: performance.now(), timer: 0, shown: "" };
          live.timer = setInterval(() => paintProgress(turn), 1000);
        }
        if (Number.isFinite(info.elapsedMs)) live.since = performance.now() - Math.max(0, info.elapsedMs);
        if (!info.heartbeat && typeof info.text === "string" && info.text.trim()) live.text = info.text.trim().slice(0, 160);
        paintProgress(turn);
        if (!turn.text) stickBottom();
      }
      function paintProgress(turn) {
        const live = turn.live;
        if (!live) return;
        const seconds = Math.floor((performance.now() - live.since) / 1000);
        const clock = seconds >= 1 ? " " + seconds + "s" : "", detail = live.text ? " · " + live.text : "";
        if (clock + detail === live.shown) return;
        live.shown = clock + detail;
        live.el.querySelector(".evo-chat__live-clock").textContent = clock;
        const node = live.el.querySelector(".evo-chat__live-detail");
        if (node.textContent !== detail) node.textContent = detail;
      }
      function endProgress(turn) {
        if (!turn.live) return;
        clearInterval(turn.live.timer);
        turn.live.el.remove();
        turn.live = null;
      }
      function toolBlock(turn, event) {
        const key = event.id || uid("tool");
        let tool = turn.tools.get(key);
        if (!tool) {
          const el = document.createElement("details");
          el.className = "evo-chat__tool evo-chat__step";
          el.open = settings.autoExpand;
          turn.el.querySelector(".evo-chat__steps").append(el);
          tool = { el, data: {} };
          turn.tools.set(key, tool);
        }
        const data = Object.assign(tool.data, event);
        const running = data.status === "running";
        tool.el.dataset.status = data.status || "done";
        const delta = data.added || data.removed ? '<span class="evo-chat__delta"><b class="is-add">+' + (data.added || 0) + '</b><b class="is-del">−' + (data.removed || 0) + "</b></span>" : "";
        const meta = (data.meta ? '<span class="evo-chat__mono evo-chat__tool-meta">' + esc(data.meta) + "</span>" : "")
          + (running ? "" : data.ms != null ? '<span class="evo-chat__mono evo-chat__tool-meta">' + (data.ms / 1000).toFixed(1) + "s</span>" : "");
        tool.el.innerHTML = '<summary><span class="evo-chat__chev">' + glyph("right", 14) + "</span>"
          + (running ? '<span class="evo-chat__spin" role="img" aria-label="Running"></span>' : data.status === "error" ? '<span class="evo-chat__step-icon is-bad">' + glyph("x", 14) + "</span>" : '<span class="evo-chat__step-icon is-ok">' + glyph("check", 14) + "</span>")
          + '<span class="evo-chat__verb">' + esc(data.verb || "Ran") + '</span><code class="evo-chat__target">' + esc(data.target || "") + "</code>" + delta + meta + "</summary>"
          + '<div class="evo-chat__tool-body">' + toolBody(data) + "</div>";
        return tool;
      }
      function toolBody(data) {
        if (data.diff) {
          const diff = Array.isArray(data.diff) ? { start: 1, lines: data.diff } : data.diff;
          let oldN = diff.start || 1, newN = diff.start || 1;
          return '<div class="evo-chat__diff" role="table" aria-label="Diff">' + diff.lines.map(line => {
            const sign = line[0] === "+" || line[0] === "-" ? line[0] : " ";
            const n = sign === "-" ? oldN++ : sign === "+" ? newN++ : (oldN++, newN++);
            return '<div role="row" data-sign="' + (sign === " " ? "0" : sign) + '"><span role="cell" class="evo-chat__ln">' + n + '</span><span role="cell" class="evo-chat__sg">' + (sign === "-" ? "−" : sign === "+" ? "+" : "") + '</span><span role="cell">' + esc(line.slice(sign === " " && line[0] !== " " ? 0 : 1)) + "</span></div>";
          }).join("") + "</div>";
        }
        if (data.todos) {
          const mark = { done: "✓", active: "●", pending: "○" };
          return '<ul class="evo-chat__todos">' + data.todos.map(todo => {
            const item = Array.isArray(todo) ? { state: todo[0], text: todo[1] } : todo;
            return '<li data-state="' + esc(item.state) + '"><span aria-hidden="true">' + (mark[item.state] || "○") + '</span><span class="evo-chat__sr">' + esc(item.state) + ": </span>" + esc(item.text) + "</li>";
          }).join("") + "</ul>";
        }
        if (data.output) return '<pre class="evo-chat__out">' + esc(data.output) + "</pre>";
        return '<p class="evo-chat__out-empty">No output.</p>';
      }
      function finishTurn(turn, { stopped = false, error = null, seconds, tokens, quiet = false, owner = topic } = {}) {
        if (turn.closed) return;
        turn.closed = true;
        if (turn.frame) cancelAnimationFrame(turn.frame);
        endProgress(turn);
        endThinking(turn);
        for (const tool of turn.tools.values()) if (tool.data.status === "running") toolBlock(turn, { id: [...turn.tools.entries()].find(([, value]) => value === tool)[0], status: stopped ? "error" : "done" });
        renderText(turn, false);
        const elapsed = seconds ?? (performance.now() - turn.started) / 1000;
        turn.tokens = tokens != null ? safeCount(tokens) : Math.max(safeCount(turn.tokens), tokensOf(turn.text) + safeCount(turn.think?.tokens));
        const acts = turn.el.querySelector(".evo-chat__acts");
        acts.hidden = false;
        acts.querySelector(".evo-chat__timing").textContent = elapsed.toFixed(1) + "s · " + kilo(turn.tokens) + " tok";
        const tag = acts.querySelector(".evo-chat__tag");
        if (stopped || error) { tag.hidden = false; tag.textContent = stopped ? "Stopped by you" : "Reply failed · " + (error.message || error); tag.dataset.tone = stopped ? "" : "negative"; }
        for (const node of root.querySelectorAll(".evo-chat__turn.is-latest")) node.classList.remove("is-latest");
        turn.el.classList.add("is-latest");
        if (!quiet && owner) {
          const added = turn.tokens + tokensOf(turn.prompt);
          owner.turns++;
          owner.tokens = safeCount(owner.tokens) + added;
          if (persist) { owner.delta = { turns: (owner.delta?.turns || 0) + 1, tokens: (owner.delta?.tokens || 0) + added }; touch(owner, "turn"); }
          owner.updated = Date.now();
          owner.sub = stopped ? "Stopped" : owner.turns + (owner.turns === 1 ? " turn" : " turns");
        }
        requestAnimationFrame(() => {
          const md = turn.el.querySelector(".evo-chat__md");
          const foldHeight = 520;
          if (md.scrollHeight <= foldHeight) return;
          // A fold can hide the horizontal scrollbar at the bottom of a table.
          const foldLine = md.getBoundingClientRect().top + foldHeight;
          if ([...md.querySelectorAll(".evo-chat__table")].some(table => {
            const { top, bottom } = table.getBoundingClientRect();
            return top < foldLine && bottom > foldLine;
          })) return;
          turn.el.classList.add("is-folded");
          turn.el.querySelector(".evo-chat__fold").hidden = false;
        });
      }

      /* ---------- Sending, streaming, stop, queue, retry ---------- */
      // Only finished uploads leave with a message; a failed file keeps its chip and Retry key in the composer.
      function readyFiles() {
        const ready = attachments.filter(item => item.state === "ready");
        for (const item of ready) attachments.splice(attachments.indexOf(item), 1);
        renderAtts();
        return ready.map(({ name, size, url, result, file }) => ({ name, size, url, result, file }));
      }
      function notice(text) {
        const note = $(".evo-chat__notice");
        note.hidden = !text;
        note.textContent = text;
      }
      /* ---------- v1.15.0 context pill: "About: <label> ×" rides with every ask as request.context ---------- */
      function setContext(value) {
        // The pill needs a label; a label-less context is only a stored route.
        const next = cleanAbout(value);
        about = next?.label ? next : null;
        const box = $(".evo-chat__about");
        box.hidden = !about;
        $(".evo-chat__lead").hidden = !about && !root.querySelector("[data-chat-action]");
        box.innerHTML = about ? '<span class="evo-chat__about-pill"' + (about.summary ? ' title="' + esc(about.summary) + '"' : "") + '><span class="evo-chat__about-text">About: <b>' + esc(about.label) + "</b></span>"
          + '<button type="button" class="evo-chat__icon evo-chat__icon--sm" data-chat="about-clear" aria-label="Remove context: ' + esc(about.label) + '" title="Remove context">' + glyph("x", 14) + "</button></span>" : "";
        // v1.16.2 auto-title: before its first message a fresh topic is named after the context and reset when it clears.
        if (topic && topic.turns === 0 && topic.autoTitle) {
          topic.title = about ? contextTitle(about.label) || "New topic" : "New topic";
          syncHead();
        }
        fire("context", { context: about ? { ...about } : null });
        return Boolean(about);
      }
      // A model list can arrive after mount (a transport's provider probe); the current pick survives when it is still listed.
      function setModels(list, preferred) {
        const next = [...new Set((list || []).map(value => String(value ?? "").trim()).filter(Boolean))];
        if (!next.length) return false;
        opts.models = next;
        if (!next.includes(settings.model)) settings.model = next.includes(preferred) ? preferred : next[0];
        const select = root.querySelector('[data-chat-setting="model"]');
        select.innerHTML = next.map(value => "<option" + (value === settings.model ? " selected" : "") + ">" + esc(value) + "</option>").join("");
        syncComposer();
        return true;
      }
      async function runAction(index) {
        const action = transport.actions?.[index];
        if (typeof action?.run !== "function") return;
        const prompt = input.value.trim() || topic.prompts.at(-1) || "";
        try { await action.run({ chat: api, prompt, context: about ? { ...about } : null, model: settings.model, effort: settings.effort, mode: settings.mode, topicId: topic.id }); }
        catch (error) { notice(error?.message || "That action failed"); }
      }
      function send(text = input.value, extra = {}) {
        const body = String(text || "").trim();
        const ready = attachments.some(item => item.state === "ready");
        if (!extra.files && attachments.some(item => item.state === "uploading")) { notice("Wait for uploads to finish before sending"); return null; }
        if (!body && !ready && !extra.files) {
          if (attachments.length) notice("Retry or remove the failed file before sending");
          return null;
        }
        // A wrap archives its topic when it finishes, so nothing new may queue behind it (or behind a queued wrap).
        if (wrapQueued()) { notice("Wrapping this topic · send once it finishes"); return null; }
        notice("");
        hideSlash();
        root.querySelector(".evo-chat__welcome")?.remove();
        const user = userTurn({ text: body, files: extra.files || readyFiles() });
        topic.prompts.push(body);
        // The first message locks the title: the context label when one is set, else the prompt. Later context never renames it.
        if (topic.autoTitle) {
          topic.title = about?.label ? contextTitle(about.label) : body.length > 42 ? body.slice(0, 40).trimEnd() + "…" : body || "Attachment";
          topic.autoTitle = false;
          touch(topic, "autoLock");
        }
        threadOf(topic).append(user.el);
        if (text === input.value || extra.fromComposer) { input.value = ""; store("draft:" + topic.id, null); autosize(); }
        // Strict FIFO: while a turn runs or others wait (even a send from a "done" listener), this prompt queues.
        if (busy || queue.length) {
          noteUser(user, "queued");
          queue.push(user);
          syncComposer();
          stickBottom(true);
          return user;
        }
        stickBottom(true);
        run(user);
        return user;
      }
      /* A turn always runs in the topic it was written in (user.owner), so a queued prompt from topic A still sends with
         A's id and lands in A's thread after the reader switches to topic B. */
      async function run(user, { regenerateOf = null } = {}) {
        if (destroyed) return { ok: false, stopped: true, error: null, text: "" };
        if (forced === "offline") { noteUser(user, "failed", "offline"); syncHead(); return { ok: false, stopped: false, error: "offline", text: "" }; }
        noteUser(user, "sent");
        user.attempts++;
        const owner = (user.owner && topics.includes(user.owner) ? user.owner : null) || topics.find(item => item.id === user.topicId) || topic;
        user.owner = owner;
        user.topicId = owner.id;
        const retrying = Boolean(user.retrying);
        user.retrying = false;
        /* A wrap routes with its topic's stored context, so wrapping an older topic from History never borrows the item on screen.
           The stored context changes only when a turn commits (below): a failed attempt never replaces it. */
        const context = user.wrap ? owner.about || null : about;
        const turn = assistantTurn(user.text);
        turn.owner = owner;
        // Regenerate re-runs this exact prompt (a wrap stays a wrap), whatever was sent after it.
        turn.user = user;
        if (regenerateOf) regenerateOf.replaceWith(turn.el); else threadOf(owner).append(turn.el);
        const controller = new AbortController();
        busy = { turn, controller, user, owner };
        owner.status = "working";
        syncComposer();
        stickBottom(true);
        /* v1.16.2 request.committed resolves true once this turn's reply is committed on screen (false when it stopped,
           failed or the chat closed), so a transport's after-turn hook can never retroactively stop a finished turn. */
        let commit = () => {};
        const committed = new Promise(resolve => { commit = resolve; });
        const request = {
          text: user.text, attachments: user.files, files: user.files, topic: owner.id, topicId: owner.id, messageId: user.id,
          model: settings.model, effort: settings.effort, mode: settings.mode, context: context ? { ...context } : null,
          signal: controller.signal, attempt: user.attempts, emit: event => handle(turn, event), ask: spec => handle(turn, { ...spec, type: "card" }),
          onProgress: info => progressRow(turn, info), committed, ...(user.wrap ? { wrap: true } : {})
        };
        const stopped = new Promise(resolve => controller.signal.addEventListener("abort", () => resolve("stopped"), { once: true }));
        let outcome = {};
        try {
          // Called as methods so a stateful transport object keeps its `this`.
          const result = user.wrap && typeof transport.wrap === "function" ? transport.wrap(request, request.emit)
            : retrying && typeof transport.retry === "function" ? transport.retry(request, request.emit)
            : typeof transport.send === "function" ? transport.send(request, request.emit)
            : demoSend(request, request.emit);
          const work = (async () => {
            if (result && typeof result[Symbol.asyncIterator] === "function") { for await (const event of result) await handle(turn, event); }
            else turn.returned = await result;
          })();
          if (await Promise.race([work, stopped]) === "stopped" || controller.signal.aborted) outcome = { stopped: true };
          else outcome = turn.done || {};
        } catch (rejection) {
          // Any rejection (a string, undefined, a plain object) becomes a real Error, so failure marks and Retry always show.
          const error = rejection instanceof Error ? rejection
            : new Error(typeof rejection === "string" && rejection.trim() ? rejection.trim() : typeof rejection?.message === "string" && rejection.message.trim() ? rejection.message.trim() : "Network error");
          if (controller.signal.aborted) outcome = { stopped: true };
          else if (!turn.text.trim() && !turn.tools.size) {
            endProgress(turn);
            turn.closed = true;
            turn.el.remove();
            noteUser(user, "failed", error.message || "Network error");
            outcome = null;
          } else outcome = { error };
        }
        if (busy?.turn === turn) busy = null;
        if (destroyed) { endProgress(turn); turn.closed = true; commit(false); return { ok: false, stopped: true, text: turn.text }; }
        if (outcome) finishTurn(turn, { ...outcome, owner });
        const ok = Boolean(outcome && !outcome.stopped && !outcome.error);
        // A committed turn records the route it used; a send with the pill cleared resets it to the default route.
        if (ok && !user.wrap) { owner.about = context ? { ...context } : null; touch(owner, "about"); }
        saveTopics(owner);
        owner.status = pending ? "waiting" : "idle";
        /* Re-read storage before "done" fires or a queued prompt starts, even if no storage event has arrived yet: another
           tab's archive, rename or restore (a wrap turn included) is already visible to "done" listeners. */
        pendingStoreSync = false;
        syncFromStore({ forceTopic: owner });
        if (launcher && panel?.hidden && outcome) launcherUnread++;
        syncComposer();
        stickBottom();
        fire(outcome ? "done" : "failed", { topic: owner.id, stopped: Boolean(outcome?.stopped) });
        commit(ok);
        // A "done" listener may have started a turn already; then that turn drains the queue when it ends, so two never overlap.
        drain();
        return { ok, stopped: Boolean(outcome?.stopped), error: outcome ? outcome.error || null : "failed", text: turn.text, returned: turn.returned };
      }
      function wrapQueued() { return Boolean(wrapping) || queue.some(item => item.wrap); }
      /* Strict FIFO: start the next queued prompt only when nothing runs, the chat is mounted and no wrap is finishing.
         A queued wrap (Retry or Regenerate) re-checks storage when it reaches the front; offline, every waiting prompt
         fails with Retry at once, so the queue never strands and the first send after reconnect starts immediately. */
      function drain() {
        while (!busy && !destroyed && !wrapping && queue.length) {
          const next = queue.shift();
          // The old reply is replaced in its own topic's thread, even when that thread is off screen (another topic is open).
          const regenerateOf = next.regenerateOf && next.owner?.thread?.contains(next.regenerateOf) ? next.regenerateOf : null;
          next.regenerateOf = null;
          next.parked = null;
          syncComposer();
          if (forced === "offline") { next.retrying = false; noteUser(next, "failed", "offline"); continue; }
          if (next.wrap) {
            if (!next.owner || !topics.includes(next.owner) || !wrapAllowed(next.owner) || next.owner.archived) {
              next.retrying = false;
              noteUser(next, "failed", next.owner?.archived ? "Already wrapped and archived" : "Topic closed");
              continue;
            }
            runWrap(next.owner, next, regenerateOf ? { regenerateOf } : {});
          } else run(next, regenerateOf ? { regenerateOf } : {});
          return;
        }
        syncComposer();
      }
      // Retry and Regenerate never jump the queue: behind a running or waiting turn they wait their turn.
      function enqueue(user, regenerateOf = null) {
        if (queue.includes(user)) return;
        user.regenerateOf = regenerateOf;
        // Remember the prompt's own state (failed with Retry, or sent) so cancelling the queued attempt restores it exactly.
        const note = user.el.querySelector(".evo-chat__note");
        user.parked = { state: user.el.dataset.state, note: note ? note.innerHTML : "" };
        noteUser(user, "queued");
        queue.push(user);
        syncComposer();
      }
      function unpark(user) {
        const { state, note } = user.parked;
        user.parked = null;
        user.regenerateOf = null;
        user.retrying = false;
        user.el.dataset.state = state;
        const noteEl = user.el.querySelector(".evo-chat__note");
        if (noteEl) noteEl.innerHTML = note;
      }
      async function handle(turn, event) {
        if (!event || turn.closed || destroyed) return undefined;
        switch (event.type) {
          case "thinking": {
            const think = thinkBlock(turn);
            if (event.text) { think.text += event.text; think.el.querySelector(".evo-chat__think-body").textContent = think.text; }
            think.tokens = event.tokens != null ? safeCount(event.tokens) : Math.max(think.tokens, tokensOf(think.text));
            think.el.querySelector(".evo-chat__think-n").textContent = kilo(think.tokens) + " tok";
            stickBottom();
            return undefined;
          }
          case "thought": endThinking(turn); return undefined;
          case "tool": endThinking(turn); toolBlock(turn, event); stickBottom(); return undefined;
          case "cite": turn.cites = event.sources || []; return undefined;
          case "text": endProgress(turn); endThinking(turn); turn.text += event.delta || event.text || ""; queueRender(turn); return undefined;
          case "card": endThinking(turn); return card(event, turn);
          case "done": turn.done = { seconds: event.seconds, tokens: event.tokens }; return undefined;
          case "error": throw new Error(event.message || "The assistant could not reply");
          default: return undefined;
        }
      }
      // Stop settles every waiting decision card (so no promise hangs and the status leaves Waiting), tells the transport,
      // then aborts the stream.
      function settleCards(receipt = "Stopped") {
        for (const entry of [...pendingCards]) entry.settle({ action: "stopped", cancelled: true }, receipt);
        pendingCards.clear();
      }
      function stop() {
        const hadCards = pendingCards.size > 0;
        settleCards();
        if (!busy) { if (hadCards) syncHead(); return hadCards; }
        const { controller, owner, user } = busy;
        try { transport.stop?.({ topicId: owner.id, messageId: user.id }); } catch { /* A failing hook never blocks Stop. */ }
        controller.abort();
        return true;
      }
      /* v1.16.2 Wrap & archive: one wrap turn on the topic's own session asks the assistant to curate it (decisions and lessons
         to EvoBrain V2, a fast-path into the app's playbook if warranted). Only a cleanly finished wrap archives the topic;
         Stop, an error or teardown leaves it open so nothing is lost. A transport may own the turn with transport.wrap(request). */
      /* Before a wrap starts or retries, read this topic's latest stored record: another tab may already have archived it
         (then refuse, keeping its summary) or saved a newer route (then wrap with that route, not this tab's stale one). */
      function wrapAllowed(owner) {
        if (!persist) return true;
        const stored = loadTopics().find(item => item.id === owner.id);
        if (!stored) return true;
        if (stored.archived) {
          Object.assign(owner, { archived: true, sub: stored.sub, title: stored.title, autoTitle: stored.autoTitle, turns: Math.max(owner.turns, stored.turns), tokens: Math.max(owner.tokens, stored.tokens) });
          syncHead();
          notice("Already wrapped and archived");
          return false;
        }
        // Another tab may have restored the topic: the stored open state wins here too.
        owner.archived = false;
        owner.about = stored.about || null;
        return true;
      }
      async function wrapTopic(target = topic) {
        const owner = target && topics.includes(target) ? target : null;
        if (!owner || destroyed || wrapping) return false;
        if (busy || queue.length) { notice("Wait for the current reply to finish before wrapping"); return false; }
        if (!wrapAllowed(owner)) return false;
        if (owner.archived || !owner.turns) { notice(owner.archived ? "This topic is already archived" : "Nothing to wrap yet · send a message first"); return false; }
        if (owner !== topic) { selectTopic(owner); fire("topic", { id: owner.id }); }
        closeHistory(false);
        notice("");
        hideSlash();
        root.querySelector(".evo-chat__welcome")?.remove();
        const user = userTurn({ text: WRAP_PROMPT });
        user.wrap = true;
        threadOf(owner).append(user.el);
        stickBottom(true);
        return runWrap(owner, user);
      }
      // One path for a first wrap and a Retry on a failed wrap turn: archive only on a clean reply with a real summary.
      async function runWrap(owner, user, runOptions = {}) {
        wrapping = owner;
        let result = null;
        try { result = await run(user, runOptions); } finally { wrapping = null; }
        if (destroyed) return false;
        try { return finishWrap(owner, user, result); } finally { settleStoreSync(); drain(); }
      }
      function finishWrap(owner, user, result) {
        if (!result?.ok) {
          // A wrap that failed after partial text keeps a visible Retry on its prompt, which re-runs this same wrap path.
          if (!result?.stopped && result?.error && typeof result.error === "object") noteUser(user, "failed", result.error.message || "Wrap failed");
          syncHead();
          if (!result?.stopped) notice("Wrap did not finish · the topic stays open");
          return false;
        }
        const returned = typeof result.returned === "string" ? result.returned : typeof result.returned?.summary === "string" ? result.returned.summary : "";
        const summary = summaryLine(result.text) || summaryLine(returned);
        // Another tab archived this topic while the wrap ran: keep its archive and summary, never overwrite them.
        const latest = persist ? loadTopics().find(item => item.id === owner.id) : null;
        if (latest?.archived) {
          Object.assign(owner, { archived: true, sub: latest.sub, title: latest.title, autoTitle: latest.autoTitle });
          syncHead();
          notice("Already wrapped and archived");
          return false;
        }
        if (!summary) { saveTopics(owner); syncHead(); notice("Wrap returned no summary · the topic stays open"); return false; }
        owner.sub = summary;
        owner.archived = true;
        owner.updated = Date.now();
        owner.status = "idle";
        touch(owner, "archived", "summary");
        saveTopics(owner);
        fire("wrap", { id: owner.id, title: owner.title, summary: owner.sub });
        if (owner === topic) newTopic();
        else syncHead();
        notice("Wrapped & archived · " + owner.title);
        return true;
      }

      /* ---------- Decision cards ---------- */
      /* A card belongs to the topic that asked for it (its turn's owner, or spec.topicId), and "Always allow in this topic"
         grants are read and written on that topic, never on whichever topic is on screen. */
      function card(spec, turn = null) {
        const kind = ["permission", "question", "plan", "confirm"].includes(spec.kind) ? spec.kind : "question";
        const owner = turn?.owner || topics.find(item => item.id === spec.topicId) || topic;
        const place = () => turn ? turn.el.querySelector(".evo-chat__cards") : threadOf(owner);
        if (kind === "permission" && spec.command && owner.allowed.has(spec.command)) {
          const done = { action: "allow", always: true, auto: true, topicId: owner.id };
          const receipt = document.createElement("p");
          receipt.className = "evo-chat__receipt";
          receipt.innerHTML = '<span class="is-ok">✓</span> Allowed automatically · <code>' + esc(spec.command) + "</code>";
          place().append(receipt);
          return Promise.resolve(done);
        }
        root.querySelector(".evo-chat__welcome")?.remove();
        const el = document.createElement("section");
        const cid = uid("card");
        el.className = "evo-chat__card";
        el.dataset.kind = kind;
        el.setAttribute("role", "group");
        el.setAttribute("aria-labelledby", cid);
        let body = "";
        let confirmPayload = null;
        if (kind === "permission") {
          body = '<pre class="evo-chat__cmd"><span aria-hidden="true">$</span> ' + esc(spec.command || "") + "</pre>"
            + (spec.scope ? '<p class="evo-chat__scope">' + spec.scope.map(item => "<span>" + esc(item).replace(/(\d[\d.,]*\s?(?:s|ms|k)?)/g, '<b class="evo-chat__mono">$1</b>') + "</span>").join("") + "</p>" : "")
            + '<div class="evo-chat__card-acts"><button type="button" class="evo-key evo-key--primary evo-key--sm" data-card="allow">Allow</button><button type="button" class="evo-key evo-key--sm" data-card="deny">Deny</button>'
            + '<label class="evo-chat__always"><input type="checkbox" class="evo-latch" data-card-always> Always allow in this topic</label></div>'
            + '<div class="evo-chat__card-row"><input class="evo-input" data-card-reason placeholder="Deny and tell the assistant what to do instead" aria-label="Deny and tell the assistant what to do instead"><button type="button" class="evo-key evo-key--sm" data-card="deny-reason">Deny and send</button></div>';
        } else if (kind === "question") {
          body = '<div class="evo-chat__options" role="group" aria-label="Answers">' + (spec.options || []).map(option => '<button type="button" class="evo-chat__option" data-card="answer" data-value="' + esc(option) + '">' + esc(option) + "</button>").join("") + "</div>"
            + '<div class="evo-chat__card-row"><input class="evo-input" data-card-answer placeholder="Or type your own answer" aria-label="Or type your own answer"><button type="button" class="evo-key evo-key--primary evo-key--sm" data-card="send-answer">Send answer</button><button type="button" class="evo-key evo-key--sm evo-key--ghost" data-card="skip">Skip</button></div>';
        } else if (kind === "confirm") {
          // Discreet (spec.discreet) masks numbers in the visible lines and in every confirm/cancel/undo payload, like Evo.confirmCard.
          const discreet = Boolean(spec.discreet);
          const maskText = analyticsKit.normalizeMaskText(spec.maskText);
          const shown = text => confirmText(spec, text);
          const quiets = Array.isArray(spec.quiets) ? spec.quiets.filter(Boolean).map(String) : (spec.quiets ? [String(spec.quiets)] : []);
          const rawPayload = {
            scope: spec.scope ? String(spec.scope) : "",
            slot: spec.slot ? String(spec.slot) : "",
            expiry: spec.expiry ? String(spec.expiry) : "",
            quiets,
            ...(spec.payload && typeof spec.payload === "object" ? spec.payload : {})
          };
          confirmPayload = discreet ? analyticsKit.sanitizeDiscreetData(rawPayload, true, maskText) : rawPayload;
          const transportSpec = discreet ? analyticsKit.sanitizeDiscreetData(spec, true, maskText) : spec;
          el.dataset.state = "pending";
          el.dataset.discreet = String(discreet);
          el._confirm = { spec, transportSpec, owner, payload: confirmPayload };
          const metaRows = [["Scope", rawPayload.scope], ["Slot", rawPayload.slot], ["Expiry", rawPayload.expiry], ["Quiets", quiets.join(", ")]].filter(([, v]) => Boolean(v));
          body = (spec.summary ? '<p class="evo-chat__confirm-summary">' + esc(shown(spec.summary)) + "</p>" : "")
            + (metaRows.length ? '<dl class="evo-chat__confirm-meta">' + metaRows.map(([k, v]) => "<div><dt>" + esc(k) + "</dt><dd>" + esc(shown(v)) + "</dd></div>").join("") + "</dl>" : "")
            + (spec.note ? '<p class="evo-chat__confirm-note">' + esc(shown(spec.note)) + "</p>" : "")
            + '<div class="evo-chat__card-acts"><button type="button" class="evo-key evo-key--primary evo-key--sm" data-card="confirm-ok">' + esc(shown(spec.confirmLabel || "Confirm")) + '</button><button type="button" class="evo-key evo-key--sm" data-card="confirm-cancel">' + esc(shown(spec.cancelLabel || "Not now")) + "</button></div>";
        } else {
          body = '<ol class="evo-chat__plan">' + (spec.steps || []).map(step => "<li>" + esc(step) + "</li>").join("") + "</ol>"
            + '<div class="evo-chat__card-acts"><button type="button" class="evo-key evo-key--primary evo-key--sm" data-card="approve-auto">Approve · auto-accept</button><button type="button" class="evo-key evo-key--sm" data-card="approve-ask">Approve · ask first</button><button type="button" class="evo-key evo-key--sm evo-key--ghost" data-card="keep">Keep planning</button></div>';
        }
        el.innerHTML = '<header class="evo-chat__card-head"><i class="evo-chat__dot" aria-hidden="true"></i><span class="evo-chat__kicker">' + KICKER[kind] + "</span>"
          + (spec.counter ? '<span class="evo-chat__mono evo-chat__counter">' + esc(kind === "confirm" ? confirmText(spec, spec.counter) : spec.counter) + "</span>" : "") + "</header>"
          + '<h3 id="' + cid + '" tabindex="-1">' + esc(kind === "confirm" ? confirmText(spec, spec.title || "Confirm this plan?") : (spec.title || (kind === "plan" ? "Approve this plan?" : "One question"))) + "</h3>" + body;
        place().append(el);
        pending++;
        owner.status = "waiting";
        syncHead();
        stickBottom(true);
        // The entry joins pendingCards before "waiting" fires, so a listener that calls stop() right away settles this card.
        const decision = new Promise(resolve => {
          const entry = { owner };
          const settlePending = () => {
            pendingCards.delete(entry);
            pending = Math.max(0, pending - 1);
            if (owner.status === "waiting" && ![...pendingCards].some(other => other.owner === owner)) owner.status = busy?.owner === owner ? "working" : "idle";
            syncHead();
          };
          el._resolve = (result, receipt) => {
            if (!pendingCards.has(entry)) return;
            const had = el.contains(document.activeElement);
            if (kind === "confirm" && (result.action === "confirm" || result.action === "cancel")) {
              settlePending();
              const acts = el.querySelector(".evo-chat__card-acts");
              if (result.action === "confirm") {
                const quiets = confirmPayload.quiets;
                const msg = confirmText(spec, spec.committedLabel) || (quiets.length ? "Confirmed · " + quiets.length + (quiets.length === 1 ? " alert quieted" : " alerts quieted") : "Confirmed");
                el.dataset.state = "committed";
                el.querySelector(".evo-chat__kicker").textContent = "Plan saved";
                if (acts) acts.innerHTML = '<span class="evo-chat__confirm-state" role="status"><span class="is-ok" aria-hidden="true">✓</span> ' + esc(msg) + '</span><button type="button" class="evo-key evo-key--sm" data-card-undo>' + esc(confirmText(spec, spec.undoLabel || "Undo")) + "</button>";
                result.undo = () => undoConfirmCard(el);
                try { if (!destroyed) spec.onConfirm?.(confirmPayload, result); } catch { /* Host callback isolated. */ }
              } else {
                el.dataset.state = "dismissed";
                el.querySelector(".evo-chat__kicker").textContent = "Not saved";
                if (acts) acts.innerHTML = '<span class="evo-chat__confirm-state" role="status">' + esc(confirmText(spec, spec.dismissedLabel || "Not saved · nothing changed.")) + "</span>";
                try { if (!destroyed) spec.onCancel?.(confirmPayload, result); } catch { /* Host callback isolated. */ }
              }
              try {
                if (had && !destroyed) {
                  if (result.action === "confirm") el.querySelector("[data-card-undo]")?.focus({ preventScroll: true });
                  else input.focus({ preventScroll: true });
                }
                if (!destroyed) {
                  try { transport.onAction?.({ type: "card", kind, topicId: owner.id, ...result }, el._confirm?.transportSpec || spec); } catch { /* Isolated. */ }
                }
                fire("card", { kind, state: el.dataset.state, result, topicId: owner.id });
              } finally { resolve(result); }
              return;
            }
            const line = document.createElement("p");
            line.className = "evo-chat__receipt";
            line.innerHTML = receipt;
            el.replaceWith(line);
            settlePending();
            if (kind === "permission" && result.action === "allow" && result.always && spec.command) owner.allowed.add(spec.command);
            try {
              if (had && !destroyed) input.focus({ preventScroll: true });
              if (!destroyed) {
                try { transport.onAction?.({ type: "card", kind, topicId: owner.id, ...result }, spec); } catch { /* A host callback error must not stall settlement, Stop or Destroy. */ }
              }
              fire("card", { kind, state: "resolved", result, topicId: owner.id });
            } finally { resolve(result); }
          };
          entry.settle = (result, label) => el._resolve(result, esc(label) + " · " + esc(el.querySelector("h3")?.textContent || KICKER[kind]));
          pendingCards.add(entry);
        });
        fire("card", { kind, state: "waiting", topicId: owner.id });
        return decision;
      }
      // A Discreet confirm card masks numbers in host-supplied text (title, summary, meta, note, custom state/action labels).
      function confirmText(spec, text) {
        return spec?.discreet && text ? analyticsKit.maskNumericText(text, analyticsKit.normalizeMaskText(spec.maskText)) : text;
      }
      function undoConfirmCard(el) {
        if (!el?._confirm || el.dataset.state !== "committed" || destroyed) return false;
        const { spec, transportSpec, owner, payload } = el._confirm;
        const had = el.contains(document.activeElement);
        el.dataset.state = "undone";
        el.querySelector(".evo-chat__kicker").textContent = "Plan undone";
        const acts = el.querySelector(".evo-chat__card-acts");
        const quiets = payload.quiets || [];
        const msg = confirmText(spec, spec.undoneLabel) || (quiets.length ? "Undone · restored " + quiets.length + (quiets.length === 1 ? " alert" : " alerts") : "Undone · restored prior state");
        if (acts) acts.innerHTML = '<span class="evo-chat__confirm-state" role="status">' + esc(msg) + "</span>";
        if (had) el.querySelector("h3")?.focus({ preventScroll: true });
        try { spec.onUndo?.(payload); } catch { /* Host callback isolated. */ }
        try { transport.onAction?.({ type: "card", kind: "confirm", action: "undo", topicId: owner.id, payload }, transportSpec || spec); } catch { /* Isolated. */ }
        fire("card", { kind: "confirm", state: "undone", result: { action: "undo", payload }, topicId: owner.id });
        return true;
      }
      function resolveCard(el, action, control) {
        const command = el.querySelector(".evo-chat__cmd")?.textContent.replace(/^\$\s*/, "") || "";
        const code = '<code>' + esc(command) + "</code>";
        if (action === "allow") el._resolve({ action: "allow", always: el.querySelector("[data-card-always]").checked }, '<span class="is-ok">✓</span> Allowed · ' + code);
        else if (action === "deny" || action === "deny-reason") {
          const reason = el.querySelector("[data-card-reason]").value.trim();
          if (action === "deny-reason" && !reason) { el.querySelector("[data-card-reason]").focus(); return; }
          el._resolve({ action: "deny", reason }, "Denied · " + code + (reason ? " · " + esc(reason) : ""));
        } else if (action === "answer" || action === "send-answer") {
          const answer = action === "answer" ? control.dataset.value : el.querySelector("[data-card-answer]").value.trim();
          if (!answer) { el.querySelector("[data-card-answer]").focus(); return; }
          el._resolve({ action: "answer", answer }, "Answered · " + esc(answer));
        } else if (action === "skip") el._resolve({ action: "skip" }, "Skipped · " + esc(el.querySelector("h3").textContent));
        else if (action === "confirm-ok") el._resolve({ action: "confirm", payload: el._confirm?.payload || {} }, '<span class="is-ok">✓</span> Plan confirmed');
        else if (action === "confirm-cancel") el._resolve({ action: "cancel", payload: el._confirm?.payload || {} }, "Not saved");
        else if (action === "approve-auto") el._resolve({ action: "approve", accept: "auto" }, '<span class="is-ok">✓</span> Plan approved · auto-accept');
        else if (action === "approve-ask") el._resolve({ action: "approve", accept: "ask" }, '<span class="is-ok">✓</span> Plan approved · ask first');
        else if (action === "keep") el._resolve({ action: "keep-planning" }, "Kept planning");
      }

      /* ---------- Composer: autosize, drafts, slash palette, attachments, voice ---------- */
      function autosize() {
        input.style.height = "auto";
        const line = parseFloat(getComputedStyle(input).lineHeight) || 20;
        input.style.height = Math.min(input.scrollHeight, line * 8 + 2) + "px";
        input.style.overflowY = input.scrollHeight > line * 8 + 2 ? "auto" : "hidden";
      }
      function slashItems() {
        const query = input.value.slice(1).toLowerCase();
        return [...SLASH.map(([cmd, hint]) => ({ cmd, hint })), ...(opts.slash || [])].filter(item => item.cmd.slice(1).toLowerCase().includes(query));
      }
      function renderSlash() {
        const open = /^\/\S*$/.test(input.value);
        const items = open ? slashItems() : [];
        if (!items.length) { hideSlash(); return; }
        slashIndex = Math.min(slashIndex, items.length - 1);
        slash.innerHTML = items.map((item, index) => '<div role="option" class="evo-chat__slash-row" id="' + id + "-opt-" + index + '" data-index="' + index + '" aria-selected="' + (index === slashIndex) + '"><code>' + esc(item.cmd) + "</code><span>" + esc(item.hint || "") + "</span></div>").join("");
        slash.hidden = false;
        slash._items = items;
        input.setAttribute("aria-expanded", "true");
        input.setAttribute("aria-activedescendant", id + "-opt-" + slashIndex);
      }
      function hideSlash() {
        slash.hidden = true;
        slashIndex = 0;
        input.setAttribute("aria-expanded", "false");
        input.removeAttribute("aria-activedescendant");
      }
      function runSlash(item) {
        hideSlash();
        input.value = "";
        store("draft:" + topic.id, null);
        autosize();
        const anchors = { "/model": "model", "/effort": "effort", "/mode": "mode" };
        if (item.run) { item.run(api); return; }
        if (item.cmd === "/new") newTopic();
        else if (item.cmd === "/clear") { threadOf(topic).replaceChildren(welcome()); topic.turns = 0; topic.tokens = 0; touch(topic, "reset"); syncHead(); saveTopics(topic); }
        else if (anchors[item.cmd]) {
          const anchor = root.querySelector('[data-chat-menu="' + anchors[item.cmd] + '"]');
          if (anchor) openMenu(anchor); else showPop(settingsPop, $('[data-chat="settings"]'));
        }
        else if (item.cmd === "/history") openHistory();
        else if (item.cmd === "/wrap") wrapTopic(topic);
        else if (item.cmd === "/compact") {
          const freed = Math.round(topic.tokens * .6);
          topic.tokens -= freed;
          const note = document.createElement("p");
          note.className = "evo-chat__receipt";
          note.innerHTML = '<span class="is-ok">✓</span> Compacted · freed <span class="evo-chat__mono">' + kilo(freed) + "</span> tokens";
          threadOf(topic).append(note);
          syncHead();
          stickBottom(true);
        } else if (item.cmd === "/context") showPop(settingsPop, $('[data-chat="settings"]'));
      }
      function renderAtts() {
        const box = $(".evo-chat__atts");
        box.hidden = !attachments.length;
        box.innerHTML = attachments.map((item, index) => '<li class="evo-chat__att" data-state="' + item.state + '">'
          + (item.url ? '<img src="' + esc(item.url) + '" alt="">' : glyph("file", 14))
          + '<span class="evo-chat__att-name">' + esc(item.name) + '</span><span class="evo-chat__mono">' + (item.state === "error" ? "Failed" : bytes(item.size)) + "</span>"
          + (item.state === "uploading" ? '<span class="evo-chat__att-bar" role="progressbar" aria-label="Uploading ' + esc(item.name) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + item.progress + '"><i style="width:' + item.progress + '%"></i></span>' : "")
          + (item.state === "error" ? '<button type="button" class="evo-chat__link" data-chat-att-retry="' + index + '">Retry</button>' : "")
          + '<button type="button" class="evo-chat__icon evo-chat__icon--sm" data-chat-att-remove="' + index + '" aria-label="Remove ' + esc(item.name) + '">' + glyph("x", 14) + "</button></li>").join("");
      }
      async function upload(item) {
        item.state = "uploading";
        item.progress = 0;
        item.attempt = (item.attempt || 0) + 1;
        item.controller = new AbortController();
        renderAtts();
        try {
          const uploader = typeof transport.onAttach === "function" ? transport.onAttach : demoAttach;
          item.result = await uploader(item.file, { attempt: item.attempt, signal: item.controller.signal, progress: value => {
            item.progress = Math.round(value);
            const bar = root.querySelectorAll(".evo-chat__att")[attachments.indexOf(item)]?.querySelector(".evo-chat__att-bar");
            if (bar) { bar.setAttribute("aria-valuenow", String(item.progress)); bar.firstElementChild.style.width = item.progress + "%"; }
          } });
          if (destroyed) return;
          item.state = "ready";
        } catch (error) {
          if (destroyed || item.controller.signal.aborted) return;
          item.state = "error";
          item.error = error?.message || "Upload failed";
        }
        if (!attachments.includes(item)) return;
        renderAtts();
        if (!attachments.some(entry => entry.state === "uploading") && $(".evo-chat__notice").textContent.startsWith("Wait")) notice("");
      }
      function attach(files) {
        for (const file of files || []) {
          if (!file) continue;
          const url = /^image\//.test(file.type || "") && URL.createObjectURL ? URL.createObjectURL(file) : "";
          if (url) urls.add(url);
          const item = { file, name: file.name || "file", size: file.size || 0, url, state: "uploading", progress: 0 };
          attachments.push(item);
          upload(item);
        }
        renderAtts();
      }
      function voice() {
        const mic = $('.evo-chat__row [data-chat="mic"]');
        const rec = $(".evo-chat__rec");
        if (recognition) { recognition.stop?.(); return; }
        const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!transport.onVoice && !Recognition) return;
        const started = Date.now();
        const base = input.value;
        const done = () => { recognition = null; clearInterval(recTimer); rec.hidden = true; mic.setAttribute("aria-pressed", "false"); input.focus(); };
        const onText = (text, final) => { input.value = (base ? base + " " : "") + text; autosize(); if (final) store("draft:" + topic.id, input.value); };
        rec.hidden = false;
        mic.setAttribute("aria-pressed", "true");
        recTimer = setInterval(() => { const s = Math.floor((Date.now() - started) / 1000); rec.querySelector(".evo-chat__rec-time").textContent = Math.floor(s / 60) + ":" + pad(s % 60); }, 250);
        if (transport.onVoice) {
          const handle = transport.onVoice({ onText, onEnd: done }) || {};
          recognition = { stop: () => { handle.stop?.(); done(); } };
          return;
        }
        recognition = new Recognition();
        recognition.interimResults = true;
        recognition.continuous = true;
        recognition.onresult = event => onText([...event.results].map(result => result[0].transcript).join(""), event.results[event.results.length - 1].isFinal);
        recognition.onend = done;
        recognition.onerror = done;
        try { recognition.start(); } catch { done(); }
      }
      function syncVoice() {
        const mic = $('.evo-chat__row [data-chat="mic"]');
        const supported = Boolean(transport.onVoice || window.SpeechRecognition || window.webkitSpeechRecognition);
        mic.setAttribute("aria-disabled", String(!supported));
        mic.title = supported ? "Dictate" : "Voice dictation is not supported in this browser";
        mic.setAttribute("aria-label", mic.title);
      }

      /* ---------- Menus (chips and history rows) ---------- */
      function openMenu(anchor, items) {
        if (!anchor) return;
        menuAnchor = anchor;
        const key = anchor.dataset.chatMenu;
        const rows = items || opts[key + "s"].map(value => ({ label: value, checked: settings[key] === value, run: () => { settings[key] = value; saveSettings(); syncComposer(); fire("setting", { key, value }); } }));
        menu._rows = rows;
        menu.innerHTML = rows.map((row, index) => '<button type="button" class="evo-chat__menu-row" role="' + (row.checked === undefined ? "menuitem" : "menuitemradio") + '"'
          + (row.checked === undefined ? "" : ' aria-checked="' + row.checked + '"') + ' data-menu-index="' + index + '">' + (row.icon ? glyph(row.icon, 14) : row.checked ? glyph("check", 14) : '<span class="evo-chat__menu-gap"></span>') + "<span>" + esc(row.label) + "</span></button>").join("");
        anchor.setAttribute("aria-expanded", "true");
        showPop(menu, anchor, key ? "start" : "end");
        (menu.querySelector('[aria-checked="true"]') || menu.querySelector("button"))?.focus({ preventScroll: true });
      }
      /* Another tab (or a Companion beside Ask Assistant) may have archived, restored, renamed, pinned or added topics. This
         pulls the latest stored metadata into this chat and repaints the header (Wrap & archive), composer and History.
         A topic with a turn or wrap in flight here is left alone until it settles. */
      function syncFromStore({ forceTopic = null } = {}) {
        if (!persist || destroyed) return false;
        let changed = false, deferred = false;
        const stored = loadTopics();
        for (const saved of stored) {
          const item = topics.find(entry => entry.id === saved.id);
          if (!item) {
            topics.push({ ...saved, status: "idle", base: baseUsed(), prompts: [], allowed: new Set(), thread: null, restored: true });
            changed = true;
            continue;
          }
          if (item.dirty || (item !== forceTopic && (item === busy?.owner || item === wrapping))) {
            // The topic's update waits for its turn to settle, but a changed record still dismisses a stale row menu now.
            if (["archived", "title", "sub", "pinned"].some(key => item[key] !== saved[key])) deferred = true;
            pendingStoreSync = true;
            continue;
          }
          for (const key of ["archived", "title", "autoTitle", "sub", "pinned", "turns", "tokens"]) {
            if (item[key] !== saved[key]) { item[key] = saved[key]; changed = true; }
          }
          if (JSON.stringify(item.about || null) !== JSON.stringify(saved.about || null)) { item.about = saved.about || null; changed = true; }
        }
        // A row menu built from the old state never lingers over a changed or vanished row.
        if ((changed || deferred) && menuAnchor?.matches?.("[data-chat-row-menu]") && popOpen(menu)) hidePop(menu);
        if (changed) syncComposer();
        return changed;
      }
      // forceTopic: the topic whose turn just settled may sync even while its wrap is still being finished.
      function settleStoreSync(forceTopic = null) {
        if (!pendingStoreSync || busy || destroyed || (wrapping && wrapping !== forceTopic)) return;
        pendingStoreSync = false;
        syncFromStore({ forceTopic });
      }
      function rowMenu(anchor, item) {
        // Re-read storage first, so the menu offers Wrap & archive or Restore for the topic's latest state.
        if (syncFromStore()) {
          anchor = rowOf(item.id)?.querySelector("[data-chat-row-menu]");
          if (!anchor) return;
        }
        openMenu(anchor, [
          { label: "Rename", icon: "edit", run: () => renameRow(item) },
          { label: item.pinned ? "Unpin" : "Pin", icon: "pin", run: () => { item.pinned = !item.pinned; touch(item, "pinned"); renderHistory(); saveTopics(item); } },
          // Wrap & archive asks the assistant to curate first; Archive files the topic at once with no AI turn.
          ...(!item.archived && item.turns > 0 ? [{ label: "Wrap & archive", icon: "wrap", run: () => wrapTopic(item) }] : []),
          // Explicit, never a toggle: a stale Archive row can never restore a topic another tab archived (and vice versa).
          (archive => ({ label: archive ? "Archive" : "Restore", icon: "archive", run: () => { item.archived = archive; touch(item, "archived"); renderHistory(); syncHead(); saveTopics(item); } }))(!item.archived),
          { label: "Copy resume command", icon: "terminal", run: () => copyText("evo resume " + item.id, anchor) }
        ]);
      }

      /* ---------- History view ---------- */
      function renderHistory() {
        const query = search.value.trim().toLowerCase();
        const today = new Date(); today.setHours(0, 0, 0, 0);
        const groups = { Pinned: [], Today: [], Yesterday: [], Earlier: [], Archived: [] };
        for (const item of topics) {
          if (item !== topic && !item.seeded && !item.restored && !item.turns && !item.named && !item.pinned && !item.archived) continue;
          if (query && !(item.title + " " + item.sub).toLowerCase().includes(query)) continue;
          const group = item.archived ? (showArchived ? "Archived" : null) : item.pinned ? "Pinned" : item.updated >= +today ? "Today" : item.updated >= +today - DAY ? "Yesterday" : "Earlier";
          if (group) groups[group].push(item);
        }
        const row = item => {
          const date = new Date(item.updated);
          const when = item.updated >= +today ? clock(date) : date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
          const state = item.status === "working" ? '<span class="evo-chat__spin" role="img" aria-label="Working"></span>' : item.status === "waiting" ? '<i class="evo-chat__wait" role="img" aria-label="Waiting on you"></i>' : '<i class="evo-chat__idle" aria-hidden="true"></i>';
          // Topic ids and titles can come from a host's history, so every interpolated value is escaped.
          return '<div class="evo-chat__hrow' + (item === topic ? " is-current" : "") + '" data-topic="' + esc(item.id) + '"><button type="button" class="evo-chat__hopen"' + (item === topic ? ' aria-current="true"' : "") + ">" + state
            + '<span class="evo-chat__htext"><span class="evo-chat__htitle">' + esc(item.title) + '</span><span class="evo-chat__hsub">' + esc(item.sub || "No messages yet") + "</span></span>"
            + '<time class="evo-chat__mono">' + esc(when) + "</time></button>"
            + '<button type="button" class="evo-chat__icon evo-chat__icon--sm" data-chat-row-menu aria-haspopup="menu" aria-expanded="false" aria-label="Actions for ' + esc(item.title) + '">' + glyph("more", 16) + "</button></div>";
        };
        const html = Object.entries(groups).filter(([, items]) => items.length)
          .map(([name, items]) => '<section class="evo-chat__hgroup" aria-label="' + name + '"><h3>' + name + "</h3>" + items.sort((a, b) => b.updated - a.updated).map(row).join("") + "</section>").join("");
        list.innerHTML = html || '<p class="evo-chat__hempty">No topics match “' + esc(query) + '”.</p>';
      }
      const rowOf = topicId => [...list.querySelectorAll("[data-topic]")].find(node => node.dataset.topic === topicId);
      function renameRow(item) {
        const node = rowOf(item.id)?.querySelector(".evo-chat__htitle");
        if (!node) return;
        const field = document.createElement("input");
        field.className = "evo-input evo-chat__rename";
        field.value = item.title;
        field.setAttribute("aria-label", "Topic name");
        node.closest(".evo-chat__hrow").replaceWith(field);
        field.focus();
        field.select();
        let settled = false;
        const finish = keep => {
          if (settled) return;
          settled = true;
          // Confirming a name, even the same text, makes it manual: context never renames it again.
          if (keep && field.value.trim()) { item.title = field.value.trim(); item.autoTitle = false; item.named = true; touch(item, "title"); saveTopics(item); }
          renderHistory();
          syncHead();
          rowOf(item.id)?.querySelector(".evo-chat__hopen")?.focus();
        };
        field.addEventListener("keydown", event => {
          if (event.key === "Enter") { event.preventDefault(); finish(true); }
          if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); finish(false); }
        });
        field.addEventListener("blur", () => finish(true));
      }
      function openHistory() {
        syncFromStore();
        historyOpen = true;
        root.toggleAttribute("data-history", true);
        historyEl.hidden = false;
        $('[data-chat="history"]').setAttribute("aria-expanded", "true");
        renderHistory();
        search.focus({ preventScroll: true });
        fire("history", { open: true });
      }
      function closeHistory(focus = true) {
        if (!historyOpen) return;
        historyOpen = false;
        root.removeAttribute("data-history");
        historyEl.hidden = !root.hasAttribute("data-split");
        $('[data-chat="history"]').setAttribute("aria-expanded", "false");
        if (focus) $('[data-chat="history"]').focus({ preventScroll: true });
        fire("history", { open: false });
      }
      function renameTitle() {
        const button = $(".evo-chat__topic");
        const field = document.createElement("input");
        field.className = "evo-input evo-chat__rename";
        field.value = topic.title;
        field.setAttribute("aria-label", "Topic name");
        button.replaceWith(field);
        field.focus();
        field.select();
        let settled = false;
        const finish = keep => {
          if (settled) return;
          settled = true;
          if (keep && field.value.trim()) { topic.title = field.value.trim(); topic.autoTitle = false; topic.named = true; touch(topic, "title"); saveTopics(topic); }
          field.replaceWith(button);
          syncHead();
          button.focus({ preventScroll: true });
          if (keep) fire("rename", { id: topic.id, title: topic.title });
        };
        field.addEventListener("keydown", event => {
          if (event.key === "Enter") { event.preventDefault(); finish(true); }
          if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); finish(false); }
        });
        field.addEventListener("blur", () => finish(true));
      }
      async function copyText(text, button) {
        try { await navigator.clipboard.writeText(text); } catch {
          const area = Object.assign(document.createElement("textarea"), { value: text });
          area.style.cssText = "position:fixed;opacity:0";
          document.body.append(area); area.select();
          try { document.execCommand("copy"); } catch { /* The copy key still reports the attempt. */ }
          area.remove();
        }
        if (!button) return;
        const label = button.querySelector("span");
        if (label && button.matches("[data-chat-copy-code], .evo-chat__link")) {
          const before = label.textContent;
          label.textContent = "Copied ✓";
          later(() => { label.textContent = before; }, 1500);
        } else if (button.classList.contains("evo-chat__link")) {
          const before = button.textContent;
          button.textContent = "Copied ✓";
          later(() => { button.textContent = before; }, 1500);
        } else {
          const before = button.innerHTML;
          button.innerHTML = glyph("check");
          button.dataset.copied = "true";
          later(() => { button.innerHTML = before; delete button.dataset.copied; }, 1500);
        }
      }

      /* ---------- Events (all delegated to the chat root) ---------- */
      function onClick(event) {
        const target = event.target;
        const control = target.closest("[data-chat], [data-chat-starter], [data-card], [data-card-undo], [data-chat-cite], [data-chat-copy-code], [data-chat-menu], [data-menu-index], [data-chat-row-menu], .evo-chat__hopen, [data-chat-att-remove], [data-chat-att-retry], [data-chat-fs], [data-chat-switch], [data-chat-action], .evo-chat__slash-row");
        if (!control || !root.contains(control)) return;
        const act = control.dataset.chat;
        if (control.matches("[data-menu-index]")) { const row = menu._rows?.[Number(control.dataset.menuIndex)]; hidePop(menu); row?.run(); return; }
        if (control.matches("[data-chat-action]")) { runAction(Number(control.dataset.chatAction)); return; }
        if (control.matches("[data-chat-menu]")) { if (popOpen(menu) && menuAnchor === control) hidePop(menu); else openMenu(control); return; }
        if (control.matches("[data-chat-row-menu]")) { const item = topics.find(entry => entry.id === control.closest("[data-topic]").dataset.topic); if (item) rowMenu(control, item); return; }
        if (control.matches(".evo-chat__hopen")) {
          const item = topics.find(entry => entry.id === control.closest("[data-topic]").dataset.topic);
          if (item) { selectTopic(item); closeHistory(false); input.focus({ preventScroll: true }); fire("topic", { id: item.id }); }
          return;
        }
        if (control.matches("[data-chat-starter]")) { const starter = opts.starters[Number(control.dataset.chatStarter)]; if (starter) send(starter.prompt || starter.title); return; }
        if (control.matches(".evo-chat__slash-row")) { runSlash(slash._items[Number(control.dataset.index)]); input.focus(); return; }
        if (control.matches("[data-card]")) { resolveCard(control.closest(".evo-chat__card"), control.dataset.card, control); return; }
        if (control.matches("[data-card-undo]")) { undoConfirmCard(control.closest(".evo-chat__card")); return; }
        if (control.matches("[data-chat-copy-code]")) { copyText(control.closest(".evo-chat__code").querySelector("code").textContent, control); return; }
        if (control.matches("[data-chat-att-remove]")) { const [item] = attachments.splice(Number(control.dataset.chatAttRemove), 1); item?.controller?.abort(); renderAtts(); input.focus(); return; }
        if (control.matches("[data-chat-att-retry]")) { const item = attachments[Number(control.dataset.chatAttRetry)]; if (item) upload(item); return; }
        if (control.matches("[data-chat-fs]")) { settings.fs = Number(control.dataset.chatFs); root.style.setProperty("--chat-fs", settings.fs + "px"); saveSettings(); syncSettings(); fire("setting", { key: "fs", value: settings.fs }); return; }
        if (control.matches("[data-chat-switch]")) { const key = control.dataset.chatSwitch; settings[key] = !settings[key]; saveSettings(); syncSettings(); syncComposer(); fire("setting", { key, value: settings[key] }); return; }
        if (control.matches("[data-chat-cite]")) {
          const source = control.closest(".evo-chat__turn")?._chat?.cites?.[Number(control.dataset.chatCite) - 1];
          if (!source) return;
          sourcePop.innerHTML = '<p class="evo-chat__mono evo-chat__src-n">Source ' + control.dataset.chatCite + "</p><h3>" + esc(source.title) + '</h3><p class="evo-chat__src-where">' + esc(source.source || "") + "</p>" + (source.excerpt ? "<blockquote>" + esc(source.excerpt) + "</blockquote>" : "")
            + (source.href && safeHref(source.href) ? '<a class="evo-link" href="' + esc(safeHref(source.href)) + '" target="_blank" rel="noopener noreferrer">Open source</a>' : "");
          showPop(sourcePop, control, "start");
          return;
        }
        const turnEl = control.closest(".evo-chat__turn"), userEl = control.closest(".evo-chat__user");
        switch (act) {
          case "rename": renameTitle(); break;
          case "about-clear": setContext(null); input.focus({ preventScroll: true }); break;
          case "new": newTopic(); break;
          case "wrap": wrapTopic(topic); break;
          case "history": historyOpen ? closeHistory() : openHistory(); break;
          case "back": closeHistory(); break;
          case "wide": if (!inPanel()) { const on = control.getAttribute("aria-pressed") !== "true"; control.setAttribute("aria-pressed", String(on)); opts.onWide?.(on); } later(syncHead, 30); break;
          case "close": if (!inPanel()) opts.onClose?.(); break;
          case "mic": if (control.getAttribute("aria-disabled") !== "true") voice(); break;
          case "attach": fileInput.click(); break;
          case "stop": stop(); break;
          case "jump": stickBottom(true); input.focus({ preventScroll: true }); break;
          // Only a brand-new queued message is removed; a queued Retry, Regenerate or Wrap Retry returns to its prompt's prior
          // state (failed with Retry, or sent), and the internal wrap prompt never lands in the composer.
          case "queue-edit": {
            const last = queue.pop();
            if (last) {
              if (last.parked) unpark(last); else last.el.remove();
              if (!last.wrap) { input.value = last.text; autosize(); }
              input.focus();
            }
            syncComposer();
            break;
          }
          case "queue-clear": queue.splice(0).forEach(item => item.parked ? unpark(item) : item.el.remove()); syncComposer(); input.focus(); break;
          // Retry goes through transport.retry when the host provides one, else through transport.send.
          case "retry": if (wrapQueued()) { notice("Wrapping this topic · retry once it finishes"); break; }
            if (!userEl?._chat || queue.includes(userEl._chat)) break;
            // A failed wrap turn retries through the wrap path, so a clean reply still archives the topic.
            if (userEl._chat.wrap) {
              const wrapUser = userEl._chat;
              // Storage is read first, so a topic another tab archived (or restored) is judged by its latest state.
              if (!wrapUser.owner || !topics.includes(wrapUser.owner) || !wrapAllowed(wrapUser.owner) || wrapUser.owner.archived) break;
              wrapUser.retrying = true;
              if (busy || queue.length) enqueue(wrapUser); else runWrap(wrapUser.owner, wrapUser);
              break;
            }
            userEl._chat.retrying = true;
            if (busy || queue.length) enqueue(userEl._chat); else run(userEl._chat);
            break;
          case "edit-turn": input.value = userEl._chat.text; autosize(); input.focus(); break;
          case "copy-turn": copyText(userEl._chat.text, control); break;
          case "copy-md": copyText(turnEl._chat.text, control); break;
          case "copy-session": copyText(topic.id, control); break;
          case "regen": {
            if (wrapQueued()) break;
            const prior = turnEl._chat?.user || userTurnFor(turnEl);
            if (!prior || queue.includes(prior) || busy?.user === prior) break;
            // Regenerating a wrap reply goes through the wrap path, so a clean reply still archives the topic.
            if (prior.wrap && !(prior.owner && topics.includes(prior.owner) && wrapAllowed(prior.owner) && !prior.owner.archived)) break;
            if (busy || queue.length) enqueue(prior, turnEl);
            else if (prior.wrap) runWrap(prior.owner, prior, { regenerateOf: turnEl });
            else run(prior, { regenerateOf: turnEl });
            break;
          }
          case "up": case "down": {
            const on = control.getAttribute("aria-pressed") !== "true";
            for (const key of turnEl.querySelectorAll('[data-chat="up"], [data-chat="down"]')) key.setAttribute("aria-pressed", "false");
            control.setAttribute("aria-pressed", String(on));
            transport.onAction?.({ type: "feedback", value: on ? act : null });
            break;
          }
          case "fold": { const open = turnEl.classList.toggle("is-folded") === false; control.textContent = open ? "Show less" : "Show more"; control.setAttribute("aria-expanded", String(open)); break; }
          default: break;
        }
      }
      function userTurnFor(turnEl) {
        let node = turnEl.previousElementSibling;
        while (node && !node.matches(".evo-chat__user")) node = node.previousElementSibling;
        return node?._chat || userTurn({ text: turnEl._chat.prompt });
      }
      function onKeydown(event) {
        const target = event.target;
        if (target.closest?.("[popover]")) {
          if (target.closest(".evo-chat__menu") && ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
            event.preventDefault();
            const rows = [...menu.querySelectorAll("button")];
            const at = rows.indexOf(document.activeElement);
            const next = event.key === "Home" ? 0 : event.key === "End" ? rows.length - 1 : (at + (event.key === "ArrowDown" ? 1 : -1) + rows.length) % rows.length;
            rows[next]?.focus();
          }
          return;
        }
        const mod = event.ctrlKey || event.metaKey;
        if (mod && !event.altKey && event.key.toLowerCase() === "k") { event.preventDefault(); historyOpen ? closeHistory() : openHistory(); return; }
        if (mod && event.shiftKey && event.key.toLowerCase() === "o") { event.preventDefault(); newTopic(); return; }
        if (target === input) {
          if (!slash.hidden && ["ArrowDown", "ArrowUp"].includes(event.key)) {
            event.preventDefault();
            const count = slash._items.length;
            slashIndex = (slashIndex + (event.key === "ArrowDown" ? 1 : -1) + count) % count;
            renderSlash();
            return;
          }
          if (!slash.hidden && (event.key === "Enter" || event.key === "Tab") && !event.shiftKey) { event.preventDefault(); runSlash(slash._items[slashIndex]); return; }
          if (!slash.hidden && event.key === "Escape") { event.preventDefault(); event.stopPropagation(); hideSlash(); return; }
          if (event.key === "ArrowUp" && !input.value && topic.prompts.length) { event.preventDefault(); input.value = topic.prompts.at(-1); autosize(); return; }
          if (event.key === "Enter" && !event.shiftKey && !event.isComposing && (settings.enterSends || mod)) {
            event.preventDefault();
            send(input.value, { fromComposer: true });
            return;
          }
        }
        if (event.key === "Escape" && !event.defaultPrevented) {
          if (busy) { event.preventDefault(); event.stopPropagation(); stop(); return; }
          if (historyOpen) { event.preventDefault(); event.stopPropagation(); closeHistory(); return; }
        }
        if (event.key === "/" && !mod && !target.closest("input, textarea, select, [contenteditable]")) { event.preventDefault(); closeHistory(false); input.focus(); input.value = "/"; renderSlash(); }
      }
      function onInput(event) {
        if (event.target === input) {
          autosize();
          store("draft:" + topic.id, input.value || null);
          renderSlash();
        } else if (event.target === search) renderHistory();
      }
      function onChange(event) {
        const target = event.target;
        if (target.matches("[data-chat-setting]")) { settings[target.dataset.chatSetting] = target.value; saveSettings(); syncComposer(); fire("setting", { key: target.dataset.chatSetting, value: target.value }); }
        else if (target.matches("[data-chat-archived]")) { showArchived = target.checked; renderHistory(); }
        else if (target === fileInput) { attach([...fileInput.files]); fileInput.value = ""; }
      }
      const hasFiles = event => [...(event.dataTransfer?.types || [])].includes("Files");
      function onDrag(event) {
        if (!hasFiles(event)) return;
        event.preventDefault();
        const drop = $(".evo-chat__drop");
        if (event.type === "dragenter") dragDepth++;
        if (event.type === "dragleave") dragDepth = Math.max(0, dragDepth - 1);
        if (event.type === "drop") { dragDepth = 0; attach([...event.dataTransfer.files]); }
        drop.hidden = !dragDepth;
      }
      function onPaste(event) {
        const files = [...(event.clipboardData?.files || [])];
        if (!files.length) return;
        event.preventDefault();
        attach(files);
      }
      form.addEventListener("submit", event => { event.preventDefault(); if (busy && sendKey.dataset.chat === "stop") return; send(input.value, { fromComposer: true }); });
      let lastTop = 0;
      stream.addEventListener("scroll", () => {
        const away = stream.scrollHeight - stream.scrollTop - stream.clientHeight;
        if (stream.scrollTop < lastTop - 2 && away > 64) pinned = false;
        else if (away < 64) pinned = true;
        lastTop = stream.scrollTop;
        syncJump();
      }, { passive: true });
      root.addEventListener("click", onClick);
      root.addEventListener("keydown", onKeydown);
      root.addEventListener("input", onInput);
      root.addEventListener("change", onChange);
      root.addEventListener("paste", onPaste);
      for (const type of ["dragenter", "dragover", "dragleave", "drop"]) root.addEventListener(type, onDrag);
      const resize = window.ResizeObserver ? new ResizeObserver(() => syncSplit()) : null;
      resize?.observe(root);
      // The page layout keeps its History column beside the thread above 1100px (the same breakpoint as chat.css).
      const splitQuery = window.matchMedia?.("(min-width: 1101px)");
      const splitChange = () => syncSplit();
      splitQuery?.addEventListener?.("change", splitChange);
      function syncSplit() {
        const split = root.dataset.layout === "page" && Boolean(splitQuery ? splitQuery.matches : window.innerWidth > 1100);
        root.toggleAttribute("data-split", split);
        historyEl.hidden = !split && !historyOpen;
        if (split) renderHistory();
      }
      const panelSync = () => later(syncHead, 0);
      document.addEventListener("evo:sidepanel", panelSync);
      // Cross-tab: a storage event for this app's topics (or a cleared store) and returning to the window re-sync; destroy() removes both.
      if (persist) {
        const topicsKey = "evo.chat:" + opts.app + ":topics";
        window.addEventListener("storage", event => { if (event.key === topicsKey || event.key === null) syncFromStore(); }, { signal: life.signal });
        window.addEventListener("focus", () => syncFromStore(), { signal: life.signal });
      }

      /* ---------- Layouts ---------- */
      function setLayout(layout) {
        if (!["docked", "page", "launcher"].includes(layout)) return false;
        const was = root.dataset.layout;
        if (was === "launcher" && layout !== "launcher") {
          if (panel && !panel.hidden) closePanel(panel, false);
          host.appendChild(root);
          launcher?.remove(); panel?.remove();
          launcher = panel = null;
        }
        root.dataset.layout = layout;
        if (layout === "launcher" && !launcher) {
          const place = opts.launcherHost || document.body;
          panel = document.createElement("aside");
          panel.className = "evo-sidepanel evo-overlay evo-chat__panel";
          panel.dataset.mode = "overlay";
          panel.dataset.size = "md";
          panel.id = id + "-panel";
          panel.hidden = true;
          panel.setAttribute("aria-labelledby", id + "-title");
          panel.innerHTML = '<div class="evo-sidepanel__grip"></div>';
          panel.appendChild(root);
          launcher = document.createElement("button");
          launcher.type = "button";
          launcher.className = "evo-chat__launcher";
          launcher.setAttribute("aria-controls", panel.id);
          launcher.setAttribute("aria-expanded", "false");
          launcher.innerHTML = mark + statusDot + '<span class="evo-chat__badge" hidden></span>';
          place.append(panel, launcher);
          init(panel);
          launcher.addEventListener("click", () => openPanel(panel, launcher));
          panel.addEventListener("evo:sidepanel", event => {
            const open = Boolean(event.detail?.open);
            launcher.hidden = open;
            launcher.setAttribute("aria-expanded", String(open));
            if (open) { launcherUnread = 0; stickBottom(true); }
            if (!open) later(() => { if (launcher && !launcher.hidden) launcher.focus({ preventScroll: true }); }, 220);
            syncHead();
          });
        }
        syncSplit();
        syncHead();
        if (was !== layout) fire("layout", { layout });
        return true;
      }
      function setLook(look) {
        if (!["deck", "sheet"].includes(look)) return false;
        root.dataset.look = look;
        fire("look", { look });
        return true;
      }

      /* Teardown: nothing queued, deferred or in flight may run afterwards. Pending cards settle as stopped, the stream and
         uploads abort, timers clear, and a launcher panel, its scrim and its key leave document.body. */
      function destroy() {
        if (destroyed) return;
        settleCards();
        destroyed = true;
        life.abort();
        try { disconnect?.(); } catch { /* A transport's cleanup never blocks teardown. */ }
        if (mountedChats.get(host) === api) mountedChats.delete(host);
        queue.splice(0);
        if (busy) { try { transport.stop?.({ topicId: busy.owner.id, messageId: busy.user.id }); } catch { /* Teardown continues. */ } busy.controller.abort(); busy = null; }
        for (const timer of timers) clearTimeout(timer);
        timers.clear();
        recognition?.stop?.();
        clearInterval(recTimer);
        resize?.disconnect();
        splitQuery?.removeEventListener?.("change", splitChange);
        document.removeEventListener("evo:sidepanel", panelSync);
        for (const item of attachments) item.controller?.abort();
        for (const url of urls) URL.revokeObjectURL?.(url);
        for (const pop of [settingsPop, menu, sourcePop]) hidePop(pop);
        if (panel && !panel.hidden) closePanel(panel, false);
        launcher?.remove();
        panel?.remove();
        root.remove();
      }

      const api = {
        element: root, id,
        send: text => send(String(text ?? "")),
        say(text, { role = "assistant", cites = [] } = {}) {
          root.querySelector(".evo-chat__welcome")?.remove();
          if (role === "user") { const user = userTurn({ text }); threadOf(topic).append(user.el); stickBottom(true); return user.el; }
          const turn = assistantTurn("");
          turn.text = String(text ?? "");
          turn.cites = cites;
          threadOf(topic).append(turn.el);
          finishTurn(turn, { seconds: 0.1 });
          saveTopics(topic);
          syncHead();
          stickBottom(true);
          return turn.el;
        },
        async stream(source, { prompt = "" } = {}) {
          if (busy) return false;
          root.querySelector(".evo-chat__welcome")?.remove();
          const user = prompt ? userTurn({ text: prompt }) : { text: "", files: [], attempts: 0, el: document.createElement("span") };
          if (prompt) { threadOf(topic).append(user.el); topic.prompts.push(prompt); }
          const events = typeof source === "string" ? source.match(/[\s\S]{1,6}/g).map(delta => ({ type: "text", delta })) : source;
          const saved = transport.send;
          transport.send = async request => {
            transport.send = saved;
            if (events && typeof events[Symbol.asyncIterator] === "function") { for await (const event of events) await request.emit(event); return; }
            for (const event of events || []) {
              if (event.wait) await wait(event.wait, request.signal);
              await request.emit(event);
            }
          };
          await run(user);
          return true;
        },
        card: spec => card(spec),
        attach: files => attach(files),
        stop, setStatus, setLayout, setLook, setContext, setModels,
        status: () => displayStatus(),
        transport: transportName,
        getContext: () => about ? { ...about } : null,
        notice: text => notice(String(text ?? "")),
        openHistory, closeHistory, newTopic,
        // v1.16.2: wrap the current topic (or one by id): curate, save to Brain, then archive on a clean finish.
        wrap: target => wrapTopic(target == null ? topic : topics.find(item => item.id === (typeof target === "string" ? target : target.id)) || null),
        topics: () => topics.map(({ id: topicId, title, pinned, archived, status }) => ({ id: topicId, title, pinned, archived, status })),
        settings: () => ({ ...settings }),
        destroy
      };
      root._evoChat = api;
      mountedChats.set(host, api);
      selectTopic(makeTopic(opts.topic ? { title: opts.topic } : {}));
      syncVoice();
      syncSettings();
      setLayout(root.dataset.layout);
      if (options.about) setContext(options.about);
      // A transport's connect(chat, { signal }) runs once after mount (a provider probe, listeners); its return is a cleanup.
      if (typeof transport.connect === "function") {
        try { const cleanup = transport.connect(api, { signal: life.signal }); if (typeof cleanup === "function") disconnect = cleanup; }
        catch (error) { notice(error?.message || "The chat transport failed to connect"); }
      }
      return api;
    }
    return { mount, markdown, railTransport };
  })();
  function mountChat(host, options) { return chatKit.mount(host, options); }


  const themes = ["dark", "light"];
  const surfaces = ["app", "site", "docs"];
  const atmospheres = ["horizon", "horizon-wide", "silk", "none"];
  const edges = ["soft", "crisp"];
  const materials = ["solid", "smoked", "frosted"];
  // v1.9.1 toast placement and surface presets (data-toast-position / data-toast-style on <html>, or per call).
  const toastPositions = ["auto", "top-center", "bottom-center", "top-right", "bottom-right", "top-left", "bottom-left"];
  const toastStyles = ["adaptive", "inverted", "hud", "slab"];
  const has = (object, key) => typeof key === "string" && Object.hasOwn(object, key);
  const numberToken = (name, fallback) => {
    const value = parseFloat(getComputedStyle(root).getPropertyValue(name));
    return Number.isFinite(value) ? value : fallback;
  };

  function state() {
    const declaredWorld = root.getAttribute("data-world");
    const world = has(DATA.worlds, declaredWorld) ? declaredWorld : "ember";
    const accent = root.getAttribute("data-accent");
    const theme = root.getAttribute("data-theme");
    const surface = root.getAttribute("data-surface");
    const resolvedSurface = surfaces.includes(surface) ? surface : "app";
    const declaredAtmosphere = root.getAttribute("data-atmosphere");
    const declaredMaterial = root.getAttribute("data-material");
    return {
      world, accent: has(DATA.accents, accent) ? accent : DATA.worlds[world].accent,
      theme: themes.includes(theme) ? theme : "dark",
      surface: resolvedSurface,
      angle: numberToken("--light-angle", 160), depth: numberToken("--depth", 1),
      grain: root.getAttribute("data-grain") !== "off",
      // An absent attribute reports what the ground shows: the site hero keeps its authored .evo-horizon.
      atmosphere: atmospheres.includes(declaredAtmosphere) ? declaredAtmosphere : (resolvedSurface === "site" ? "horizon" : "none"),
      // An absent data-material renders implicit Smoked under an explicit horizon, horizon-wide or silk atmosphere,
      // and solid otherwise, so a v1.2 page with neither attribute keeps solid surfaces.
      material: materials.includes(declaredMaterial) ? declaredMaterial
        : (declaredMaterial === null && ["horizon", "horizon-wide", "silk"].includes(declaredAtmosphere) ? "smoked" : "solid"),
      edge: root.getAttribute("data-edge") === "crisp" ? "crisp" : "soft",
      toastPosition: toastPositions.includes(root.getAttribute("data-toast-position")) ? root.getAttribute("data-toast-position") : "auto",
      toastStyle: toastStyles.includes(root.getAttribute("data-toast-style")) ? root.getAttribute("data-toast-style") : "adaptive"
    };
  }

  function set(options = {}) {
    if (!options || typeof options !== "object" || Array.isArray(options)) return false;
    const { world, accent, theme, surface, angle, depth, grain, atmosphere, material, edge, toastPosition, toastStyle } = options;
    const removeAccent = accent === null || accent === "";
    const removeAtmosphere = atmosphere === null || atmosphere === "";
    const removeMaterial = material === null || material === "";
    const removeEdge = edge === null || edge === "";
    const removeToastPosition = toastPosition === null || toastPosition === "";
    const removeToastStyle = toastStyle === null || toastStyle === "";
    if ((world !== undefined && !has(DATA.worlds, world))
      || (accent !== undefined && !removeAccent && !has(DATA.accents, accent))
      || (theme !== undefined && !themes.includes(theme))
      || (surface !== undefined && !surfaces.includes(surface))
      || (angle !== undefined && !Number.isFinite(angle))
      || (depth !== undefined && !Number.isFinite(depth))
      || (grain !== undefined && typeof grain !== "boolean")
      || (atmosphere !== undefined && !removeAtmosphere && !atmospheres.includes(atmosphere))
      || (material !== undefined && !removeMaterial && !materials.includes(material))
      || (edge !== undefined && !removeEdge && !edges.includes(edge))
      || (toastPosition !== undefined && !removeToastPosition && !toastPositions.includes(toastPosition))
      || (toastStyle !== undefined && !removeToastStyle && !toastStyles.includes(toastStyle))) return false;

    for (const [key, value] of Object.entries({
      world, theme, surface, atmosphere: removeAtmosphere ? undefined : atmosphere, material: removeMaterial ? undefined : material
    })) {
      if (value !== undefined) root.setAttribute("data-" + key, value);
    }
    if (removeAccent) root.removeAttribute("data-accent");
    else if (accent !== undefined) root.setAttribute("data-accent", accent);
    if (removeAtmosphere) root.removeAttribute("data-atmosphere");
    if (removeMaterial) root.removeAttribute("data-material");
    if (removeEdge) root.removeAttribute("data-edge");
    else if (edge !== undefined) root.setAttribute("data-edge", edge);
    if (removeToastPosition) root.removeAttribute("data-toast-position");
    else if (toastPosition !== undefined) root.setAttribute("data-toast-position", toastPosition);
    if (removeToastStyle) root.removeAttribute("data-toast-style");
    else if (toastStyle !== undefined) root.setAttribute("data-toast-style", toastStyle);
    if (angle !== undefined) root.style.setProperty("--light-angle", angle + "deg");
    if (depth !== undefined) root.style.setProperty("--depth", String(depth));
    if (grain !== undefined) root.setAttribute("data-grain", grain ? "on" : "off");
    root.dispatchEvent(new CustomEvent("evo:change", { detail: state() }));
    return true;
  }

  const appearanceFields = {
    world: value => has(DATA.worlds, value),
    accent: value => value === "" || value === null || has(DATA.accents, value),
    theme: value => themes.includes(value),
    angle: value => Number.isInteger(value) && value >= 0 && value < 360,
    grain: value => typeof value === "boolean",
    atmosphere: value => value === "" || value === null || atmospheres.includes(value),
    material: value => value === "" || value === null || materials.includes(value),
    edge: value => value === "" || value === null || edges.includes(value),
    toastPosition: value => value === "" || value === null || toastPositions.includes(value),
    toastStyle: value => value === "" || value === null || toastStyles.includes(value),
    // v1.8.0: the page's shared top bar, shown or hidden per app from the Appearance deck.
    topbar: value => typeof value === "boolean"
  };
  const switchers = new WeakMap();
  const appThemeScopes = new Map();
  const switcherContexts = new WeakMap();
  let floatingSwitcher, floatingContext;
  const syncQueues = new Map();
  const storageFallback = new Map();
  let appearanceDefaults, activeAppearance, appearanceRevision = 0;
  let switcherId = 0;

  function appearanceKey(key, { app, themeScope }) {
    return "evo." + key + (key === "theme" && themeScope === "global" ? "" : ":" + app);
  }

  function appearanceStorage(key, value) {
    if (value === undefined && storageFallback.has(key)) return storageFallback.get(key);
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, value);
      storageFallback.delete(key);
    } catch {
      if (value === undefined) return storageFallback.get(key) ?? null;
      storageFallback.set(key, value);
    }
  }

  function validAppearance(look) {
    return Object.fromEntries(Object.entries(appearanceFields).flatMap(([key, valid]) =>
      valid(look?.[key]) ? [[key, look[key]]] : []));
  }

  function savedAppearance(context) {
    const saved = {};
    for (const key of Object.keys(appearanceFields)) {
      const value = appearanceStorage(appearanceKey(key, context));
      if (value === null) continue;
      saved[key] = key === "angle" ? (value.trim() ? Number(value) : NaN)
        : key === "grain" || key === "topbar" ? ({ true: true, false: false })[value] : value;
    }
    return validAppearance(saved);
  }

  /* v1.8.0 shared top bar: [data-evo-topbar-host] first, else a page-level .evo-topbar outside any panel or showcase preview. */
  function topbarHost() {
    if (typeof document.querySelector !== "function") return null;
    return document.querySelector("[data-evo-topbar-host]") || [...document.querySelectorAll(".evo-topbar")]
      .find(bar => !bar.closest(".evo-card, .evo-surface, .evo-raised, .evo-overlay, .studio-showcase")) || null;
  }
  const topbarDefault = host => host.getAttribute("data-evo-topbar-default") !== "off";
  const topbarShown = host => Boolean(host) && !host.hidden;
  function usableTrigger(trigger) {
    return trigger && !trigger.disabled && !trigger.closest("[hidden], [inert]")
      && trigger.getClientRects().length > 0 && getComputedStyle(trigger).visibility === "visible"
      && (trigger.checkVisibility?.({ opacityProperty: true }) ?? true);
  }

  const switcherSelector = "[data-evo-switcher], .evo-switcher";
  const floatPositions = ["top-right", "bottom-left", "bottom-right", "off"];
  const inlineSwitchers = () => [...document.querySelectorAll(switcherSelector)]
    .filter(host => host !== floatingSwitcher && switchers.has(host));

  function floatCorner(inline = inlineSwitchers()) {
    const hosts = inline.filter(host => !activeAppearance || switcherContexts.get(host).app === activeAppearance.app);
    const position = root.getAttribute("data-float") ?? hosts.find(host => host.hasAttribute("data-float"))?.getAttribute("data-float");
    return floatPositions.includes(position) ? position : "top-right";
  }

  function canHideTopbar(host = topbarHost()) {
    if (!host) return false;
    const inline = inlineSwitchers();
    if (floatCorner(inline) !== "off") return true;
    return inline.some(node => !host.contains(node) && usableTrigger(node.querySelector(".evo-switcher__trigger")));
  }

  function refreshFloatingSwitcher() {
    if (!document.body) return;
    const inline = inlineSwitchers();
    const hosts = inline.filter(host => !activeAppearance || switcherContexts.get(host).app === activeAppearance.app);
    const source = hosts[0];
    const corner = floatCorner(inline);
    const visible = inline.find(host => {
      const btn = host.querySelector(".evo-switcher__trigger");
      if (usableTrigger(btn)) return true;
      // v1.17.0: an inline Cog temporarily inerted by an open modal side panel sheet is still present; never spawn a second floating Cog over the dimmed top bar.
      if (modalPanels.size && btn && !btn.disabled && !btn.closest("[hidden]") && btn.getClientRects().length > 0
        && getComputedStyle(btn).visibility === "visible" && [...inertedByPanels].some(node => node.contains(btn))) return true;
      return false;
    });
    if (corner === "off" || visible) {
      if (floatingSwitcher && !floatingSwitcher.hidden) {
        floatingSwitcher.querySelector(".evo-switcher__panel:popover-open")?.hidePopover();
        floatingSwitcher.hidden = true;
      }
      return visible?.querySelector(".evo-switcher__trigger");
    }
    const context = source ? switcherContexts.get(source) : activeAppearance;
    if (floatingSwitcher && floatingContext !== context) {
      switchers.get(floatingSwitcher)?.destroy();
      floatingSwitcher.remove();
      floatingSwitcher = null;
    }
    if (!floatingSwitcher) {
      floatingSwitcher = document.createElement("div");
      floatingSwitcher.className = "evo-switcher--floating";
      document.body.append(floatingSwitcher);
      mountSwitcher(floatingSwitcher, context);
      floatingContext = context ?? activeAppearance;
    }
    if (floatingSwitcher.dataset.float !== corner) floatingSwitcher.dataset.float = corner;
    if (floatingSwitcher.hidden) floatingSwitcher.hidden = false;
    return floatingSwitcher.querySelector(".evo-switcher__trigger");
  }

  function showTopbar(on, host = topbarHost()) {
    if (!host) return;
    const show = typeof on === "boolean" ? on : topbarDefault(host);
    host.hidden = show ? false : canHideTopbar(host);
    syncToastBars();
  }

  function restore(app = root.getAttribute("data-evo-app") || activeAppearance?.app, options = {}) {
    if (typeof app !== "string" || !app.trim()) return false;
    // v1.8.0: Dark/Light is per app by default, so two Evo apps never overwrite each other's mode; "global" is opt-in.
    const themeScope = options.themeScope ?? appThemeScopes.get(app) ??
      (root.getAttribute("data-evo-theme-scope") === "global" ? "global" : "app");
    if (themeScope !== "app" && themeScope !== "global") return false;
    if (!appearanceDefaults) {
      const { world, accent, theme, angle, grain } = state();
      // Unauthored atmosphere and material stay absent on restore and reset, so a v1.2 page keeps its .evo-horizon and solid surfaces.
      const declaredAtmosphere = root.getAttribute("data-atmosphere");
      const declaredMaterial = root.getAttribute("data-material");
      appearanceDefaults = {
        world, accent: has(DATA.accents, root.getAttribute("data-accent")) ? accent : null, theme, angle, grain,
        atmosphere: atmospheres.includes(declaredAtmosphere) ? declaredAtmosphere : null,
        material: materials.includes(declaredMaterial) ? declaredMaterial : null,
        ...Object.fromEntries([["edge", "data-edge"], ["toastPosition", "data-toast-position"], ["toastStyle", "data-toast-style"]]
          .map(([key, attr]) => {
            const value = root.getAttribute(attr);
            return [key, appearanceFields[key](value) ? value : null];
          }))
      };
    }
    if (activeAppearance?.app !== app || activeAppearance.themeScope !== themeScope) activeAppearance = { app, themeScope };
    appThemeScopes.set(app, themeScope);
    appearanceRevision++;
    const saved = savedAppearance(activeAppearance);
    showTopbar(saved.topbar);
    return set({ ...appearanceDefaults, ...saved });
  }

  const syncKey = ({ syncUrl, app, themeScope }) => JSON.stringify([syncUrl, app, themeScope]);

  function syncAppearance(context, clear) {
    if (!context.syncUrl) return;
    const key = syncKey(context);
    const body = JSON.stringify({ app: context.app, themeScope: context.themeScope, look: clear ? null : savedAppearance(context) });
    const queued = syncQueues.get(key);
    if (queued) {
      queued.body = body;
      return;
    }
    const queue = { body };
    syncQueues.set(key, queue);
    queue.done = (async () => {
      while (queue.body) {
        const body = queue.body;
        queue.body = null;
        try {
          await window.fetch(context.syncUrl, {
            method: "PUT", headers: { "Content-Type": "application/json" }, body, signal: AbortSignal.timeout(4000)
          });
        } catch { /* Keep the local update and continue to the latest snapshot. */ }
      }
      syncQueues.delete(key);
    })();
  }

  function saveAppearance(context, look) {
    for (const [key, value] of Object.entries(look)) {
      appearanceStorage(appearanceKey(key, context), String(value ?? ""));
    }
  }

  async function syncRestore(context, signal) {
    const revision = appearanceRevision;
    try {
      const pending = syncQueues.get(syncKey(context));
      if (pending) await pending.done;
      if (signal.aborted || revision !== appearanceRevision) return;
      const url = new URL(context.syncUrl, document.baseURI);
      url.searchParams.set("app", context.app);
      url.searchParams.set("themeScope", context.themeScope);
      const response = await window.fetch(url, { signal: AbortSignal.any([signal, AbortSignal.timeout(4000)]) });
      if (!response.ok) return;
      const remote = validAppearance((await response.json())?.look);
      if (signal.aborted || revision !== appearanceRevision || !Object.keys(remote).length) return;
      saveAppearance(context, { ...remote, ...savedAppearance(context) });
      restore(context.app, context);
    } catch { /* Local appearance works when the endpoint is unavailable. */ }
  }

  /* v1.7.0 Machined E Monolith: Evo's official symbol mark. The LED dot follows the active accent. */
  const markSvg = '<svg class="evo-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">'
    + '<rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.2" stroke="currentColor" stroke-opacity="0.28" stroke-width="1.5"/>'
    + '<rect x="6.5" y="6.8" width="11" height="2.2" rx="1.1" fill="currentColor"/>'
    + '<rect x="6.5" y="10.9" width="7.2" height="2.2" rx="1.1" fill="currentColor" opacity="0.72"/>'
    + '<circle cx="16.4" cy="12" r="1.45" fill="var(--accent)"/>'
    + '<rect x="6.5" y="15" width="11" height="2.2" rx="1.1" fill="currentColor"/></svg>';

  /* Anchors a fixed or top-layer panel to its trigger, flipping above when the space below is short. */
  function anchorPanel(panel, trigger, cap = "100vh") {
    const rect = trigger.getBoundingClientRect();
    const { clientWidth, clientHeight } = root;
    const gap = 8;
    const width = Math.min(panel.offsetWidth, clientWidth - gap * 2);
    const below = clientHeight - rect.bottom - gap * 2;
    const above = rect.top - gap * 2;
    const openAbove = below < panel.scrollHeight && above > below;
    panel.style.left = Math.max(gap, Math.min(rect.right - width, clientWidth - width - gap)) + "px";
    panel.style.top = openAbove ? "auto" : Math.max(gap, rect.bottom + gap) + "px";
    panel.style.bottom = openAbove ? Math.max(gap, clientHeight - rect.top + gap) + "px" : "auto";
    panel.style.maxHeight = "min(" + cap + ", " + Math.max(0, openAbove ? above : below) + "px)";
  }

  const cogSvg = '<svg class="evo-switcher__cog" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">'
    + '<path d="M10 2.75h4l.55 2.48 1.45.84 2.43-.76 2 3.46-1.88 1.72v1.68l1.88 1.72-2 3.46-2.43-.76-1.45.84L14 20h-4l-.55-2.57L8 16.59l-2.43.76-2-3.46 1.88-1.72v-1.68L3.57 8.77l2-3.46L8 6.07l1.45-.84z" transform="translate(0 .625)" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round"/>'
    + '<circle cx="12" cy="12" r="2.45"/></svg>';

  const lookSegments = [
    ["theme", "Theme", [["dark", "Dark", "Dark theme"], ["light", "Light", "Light theme"]]],
    ["material", "Material", [["solid", "Solid", "Solid: opaque machined panels"], ["smoked", "Smoked", "Smoked: calm deep glass over the atmosphere"], ["frosted", "Frosted", "Frosted: brighter glass with a soft top catchlight"]]],
    ["atmosphere", "Atmosphere", [["horizon", "Thin", "Thin: horizon sphere with a crisp thin corona"], ["horizon-wide", "Wide", "Wide: horizon sphere with a lush wide corona"], ["silk", "Silk", "Silk: soft ambient corner wash"], ["none", "Flat", "Flat: plain ground, glass turns solid"]]],
    ["edge", "Edge", [["soft", "Soft", "Soft edges"], ["crisp", "Crisp", "Crisp edges"]]]
  ];
  const toastLabels = {
    toastPosition: ["Auto (Top / Phone Bottom)", "Top center", "Bottom center", "Top right", "Bottom right", "Top left", "Bottom left"],
    toastStyle: ["Adaptive", "Inverted", "HUD", "Slab"]
  };
  const worldGroups = [["core", "Core Worlds"], ["curated", "Curated Worlds"], ["opt-in", "Opt-in"]];
  const html = value => String(value).replace(/[&<>"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);

  /* v1.16.0 Settings Deck: an app registers its page configuration once and the Cog grows a second tab
     (Appearance | <App>). Workflow triggers (Ask Assistant, Search, ?, in-card verbs) stay on the surface.
     One registration per app; the newest wins. Only one deck renders an app's tab at a time. */
  const settingsTabs = ["appearance", "app"];
  const appSettings = new Map();
  const settingsOwners = new Map();
  // Declarative sources (template or [data-evo-app-settings]) and their handles; a source that leaves the page unregisters.
  const settingsNodes = new Map();
  // A live element keeps one page marker and its authored hidden state across every registration that uses it.
  const settingsHomes = new WeakMap();

  function elementSettings(element) {
    let home = settingsHomes.get(element);
    if (!home) {
      home = { marker: document.createComment("evo-app-settings"), hidden: element.hidden, users: 0 };
      element.before?.(home.marker);
      settingsHomes.set(element, home);
    }
    home.users++;
    const putBack = () => {
      element.hidden = home.hidden;
      if (home.marker.isConnected) home.marker.after(element);
      else element.remove();
    };
    return {
      render: container => {
        element.hidden = false;
        container.append(element);
        return () => { if (container.contains(element)) putBack(); };
      },
      release: () => {
        if (--home.users > 0) return;
        // Only an element still showing in a deck goes home; one the page removed stays removed.
        if (element.closest?.(".evo-switcher__pane")) putBack();
        else element.hidden = home.hidden;
        home.marker.remove();
        settingsHomes.delete(element);
      }
    };
  }

  function registerSettings(options = {}) {
    if (typeof options === "function") options = { render: options };
    if (!options || typeof options !== "object") return null;
    const { element } = options;
    let template = options.template;
    if (typeof template === "string") template = document.querySelector?.(template);
    let render = options.render, release;
    if (typeof render !== "function" && template?.content) render = container => { container.append(template.content.cloneNode(true)); };
    if (typeof render !== "function" && element?.nodeType === 1) ({ render, release } = elementSettings(element));
    if (typeof render !== "function") return null;
    const app = typeof options.app === "string" && options.app.trim() ? options.app.trim()
      : activeAppearance?.app ?? root.getAttribute("data-evo-app") ?? "default";
    const entry = { app, render, release, revision: 0 };
    const configure = next => {
      if (typeof next.label === "string" && next.label.trim()) entry.label = next.label.trim();
      else if (!entry.label) entry.label = "Page";
      if (settingsTabs.includes(next.defaultTab)) entry.defaultTab = next.defaultTab;
      else if (!entry.defaultTab) entry.defaultTab = "appearance";
      if (typeof next.render !== "function" || next.render === entry.render) return false;
      entry.render = next.render;
      return true;
    };
    configure(options);
    const live = () => appSettings.get(app) === entry;
    const notify = () => root.dispatchEvent(new CustomEvent("evo:settings", { detail: { app, label: entry.label, registered: live() } }));
    const replaced = appSettings.get(app);
    appSettings.set(app, entry);
    // Decks tear the old tab down (its cleanup runs) before the replaced registration lets go of its source.
    notify();
    replaced?.release?.();
    return {
      app,
      get label() { return entry.label; },
      get registered() { return live(); },
      update(next) {
        if (!live() || (next !== undefined && (!next || typeof next !== "object"))) return false;
        // update() re-renders the tab; a new render function does too, while a new label or default tab only relabels it.
        if (configure(next ?? {}) || next === undefined || next.rerender === true) entry.revision++;
        notify();
        return true;
      },
      open(tab = "app") { return live() && openSettings(tab, { app }); },
      close() { if (live()) settingsOwners.get(app)?.close(); },
      unregister() {
        if (!live()) return false;
        appSettings.delete(app);
        notify();
        entry.release?.();
        return true;
      }
    };
  }

  // Opens the deck reachable for the app (inline Cog first, else the floating one), on a tab when it has two.
  // An explicit app with no reachable Cog returns false instead of opening another app's deck.
  function openSettings(tab, options = {}) {
    if (tab && typeof tab === "object") { options = tab; tab = options.tab; }
    if (!document.body) return false;
    const fallback = refreshFloatingSwitcher()?.closest(".evo-switcher");
    const explicit = typeof options?.app === "string" && options.app ? options.app : null;
    const want = explicit ?? activeAppearance?.app;
    const reachable = [...inlineSwitchers(), floatingSwitcher, fallback].filter(host => host && !host.hidden && switchers.has(host)
      && usableTrigger(host.querySelector(".evo-switcher__trigger")));
    const host = reachable.find(node => switcherContexts.get(node)?.app === want) || (explicit ? null : reachable[0]);
    return switchers.get(host)?.open(tab) ?? false;
  }

  function discoverSettings(nodes) {
    for (const node of nodes) {
      // A detached source (added and removed in one batch) never registers. A source the app unregistered itself stays
      // unregistered until it leaves the page and comes back.
      if (!node.isConnected || settingsNodes.has(node)) continue;
      const isTemplate = node.tagName === "TEMPLATE";
      const handle = registerSettings({
        app: node.getAttribute("data-app") || undefined, label: node.getAttribute("data-label") || undefined,
        defaultTab: node.getAttribute("data-default-tab") || undefined, ...(isTemplate ? { template: node } : { element: node })
      });
      if (handle) settingsNodes.set(node, handle);
    }
  }

  // A declarative source removed with its route takes its tab with it. A live element showing in a deck is still connected,
  // so its page marker tells whether its route is still there.
  function pruneSettings() {
    for (const [node, handle] of settingsNodes) {
      const marker = settingsHomes.get(node)?.marker;
      if (node.isConnected && (!marker || marker.isConnected)) continue;
      settingsNodes.delete(node);
      handle.unregister();
    }
  }

  function mountSwitcher(host, options = {}) {
    if (!host || typeof host.querySelector !== "function") return null;
    if (switchers.has(host)) return switchers.get(host);
    const app = options.app ?? host.getAttribute("data-app") ?? root.getAttribute("data-evo-app") ?? "default";
    const themeScope = options.themeScope ?? host.getAttribute("data-theme-scope") ??
      (root.getAttribute("data-evo-theme-scope") === "global" ? "global" : "app");
    if (options.label === "text") host.setAttribute("data-label", options.label);
    if (floatPositions.includes(options.float)) host.setAttribute("data-float", options.float);
    const syncUrl = options.syncUrl === undefined ? host.getAttribute("data-sync-url") : options.syncUrl;
    const context = { app, themeScope, syncUrl };
    const isActive = () => activeAppearance?.app === app && activeAppearance.themeScope === themeScope;
    if (!isActive() && !restore(app, context)) return null;

    let id;
    do { id = "evo-appearance-" + ++switcherId; } while (document.getElementById(id));
    const press = (key, value, label, title, extra = "") =>
      `<button type="button" class="evo-preset" data-evo-controlled data-evo-look="${key}" data-value="${value}" aria-pressed="false" title="${html(title)}"${extra}>${label}</button>`;
    const segment = ([key, label, values]) => `<div class="evo-switcher__seg-row"><span class="evo-switcher__label" id="${id}-${key}">${label}</span>
          <div class="evo-presets evo-switcher__seg" role="group" aria-labelledby="${id}-${key}">${values.map(([value, text, title]) => press(key, value, text, title)).join("")}</div></div>`;
    const tile = ([key, world]) => {
      const accent = DATA.accents[world.accent];
      return `<button type="button" class="evo-switcher__world" data-evo-look="world" data-value="${key}" aria-pressed="false" title="${html(world.name + " · " + accent.name)}"`
        + ` style="--sw-dark:${world.dark.bg};--sw-light:${world.light.bg};--sw-accent-dark:${accent.dark.fill};--sw-accent-light:${accent.light.fill}">`
        + `<span class="evo-switcher__chip" aria-hidden="true"></span><span class="evo-switcher__name">${html(world.name)}</span></button>`;
    };
    const option = ([key, item]) => '<option value="' + key + '"><span class="evo-switcher__swatch" style="--sw:' + item.base + '" aria-hidden="true"></span><span>' + html(item.name) + "</span></option>";
    const hasTopbar = Boolean(topbarHost());
    const toastSelect = (key, label, values) => `<label class="evo-switcher__seg-row"><span class="evo-switcher__label">${label}</span>
          <select class="evo-select evo-switcher__toast-select" name="${key}">${values.map((value, i) =>
            `<option value="${value}">${toastLabels[key][i]}</option>`).join("")}</select></label>`;
    host.classList.add("evo-popover", "evo-switcher");
    host.innerHTML = `
      <button type="button" class="evo-key evo-key--sm evo-switcher__trigger" popovertarget="${id}" aria-label="Appearance" title="Appearance" aria-haspopup="dialog" aria-expanded="false" aria-controls="${id}">${cogSvg}${host.getAttribute("data-label") === "text" ? '<span class="evo-switcher__trigger-text">Appearance</span>' : ""}</button>
      <div id="${id}" class="evo-popover__panel evo-switcher__panel" popover="auto" role="dialog" aria-label="Appearance">
        <section class="evo-switcher__section" aria-label="Mode and material">
          ${lookSegments.map(segment).join("\n          ")}
        </section>
        <section class="evo-switcher__section" aria-labelledby="${id}-world">
          <div class="evo-switcher__head"><span class="evo-switcher__label" id="${id}-world">World</span><span class="evo-switcher__value" data-evo-look-name="world"></span></div>
          <div class="evo-switcher__worlds" role="group" aria-labelledby="${id}-world">${worldGroups.map(([group, label]) => {
            const members = Object.entries(DATA.worlds).filter(([, world]) => world.group === group);
            return `<span class="evo-switcher__group">${label} <span class="evo-num">${members.length}</span></span>` + members.map(tile).join("");
          }).join("")}</div>
        </section>
        <section class="evo-switcher__section" aria-labelledby="${id}-accent">
          <div class="evo-switcher__head"><span class="evo-switcher__label" id="${id}-accent">Accent</span><span class="evo-switcher__value" data-evo-look-name="accent"></span></div>
          <div class="evo-switcher__accents" role="group" aria-labelledby="${id}-accent"></div>
          <details class="evo-switcher__all"><summary>All ${Object.keys(DATA.accents).length} accents</summary>
            <select class="evo-select" name="accent" aria-label="Any accent with this world"><button><selectedcontent></selectedcontent></button><option value=""><span class="evo-switcher__swatch evo-switcher__swatch--world" aria-hidden="true"></span><span>World default</span></option>${Object.entries(DATA.accents).map(option).join("")}</select>
          </details>
        </section>
        <section class="evo-switcher__section" aria-label="Light and finish">
          <label class="evo-field evo-switcher__angle-field"><span class="evo-actions">Light angle <span class="evo-num evo-switcher__angle" aria-hidden="true"></span></span><input type="range" class="evo-fader" name="angle" min="0" max="359"></label>
        </section>
        <section class="evo-switcher__section" aria-label="Toasts">
          ${toastSelect("toastPosition", "Toast position", toastPositions)}
          ${toastSelect("toastStyle", "Toast style", toastStyles)}
          <div class="evo-switcher__foot"><div class="evo-switcher__toggles"><label class="evo-switcher__grain"><input type="checkbox" name="grain" role="switch"> Grain</label>${hasTopbar
            ? '<label class="evo-switcher__grain evo-switcher__topbar"><input type="checkbox" name="topbar" role="switch"> Shared top bar</label>' : ""}</div><button type="button" class="evo-key evo-key--sm evo-switcher__reset">Reset</button></div>
        </section>
      </div>`;
    const panel = host.querySelector(".evo-switcher__panel");
    const trigger = host.querySelector(".evo-switcher__trigger");
    const accent = panel.querySelector('[name="accent"]');
    const accentRow = panel.querySelector(".evo-switcher__accents");
    const worldName = panel.querySelector('[data-evo-look-name="world"]');
    const accentName = panel.querySelector('[data-evo-look-name="accent"]');
    const angle = panel.querySelector('[name="angle"]');
    const angleLabel = panel.querySelector(".evo-switcher__angle");
    const grain = panel.querySelector('[name="grain"]');
    const topbar = hasTopbar ? panel.querySelector('[name="topbar"]') : null;
    const toastControls = ["toastPosition", "toastStyle"].map(key => [key, panel.querySelector('[name="' + key + '"]')]);
    const resetButton = panel.querySelector(".evo-switcher__reset");
    const lifetime = new AbortController();
    const { signal } = lifetime;
    let accentWorld;

    // v1.16.0 Settings Deck. settings stays null until the app registers page settings, so an app without them
    // keeps the single Appearance view, markup and labels exactly as before.
    // v1.18.0: the deck also grows its second tab when this page has a real Rail (hasWorkspace), for the Workspace folder.
    let settings = null, settingsRevision = -1, appRendered = false, appCleanup = null, currentTab = "appearance";
    let tabBar = null, appearancePane = null, appPane = null, appCustom = null, hasWorkspace = false;
    const tabButton = name => tabBar?.querySelector('[data-evo-settings-tab="' + name + '"]');
    const closeDeck = () => { if (panel.matches(":popover-open")) panel.hidePopover(); };

    function deckLabel(text) {
      trigger.setAttribute("aria-label", text);
      trigger.title = text;
      panel.setAttribute("aria-label", text);
      const label = trigger.querySelector?.(".evo-switcher__trigger-text");
      if (label) label.textContent = text;
    }

    function settingsPane(name) {
      const node = document.createElement("div");
      node.id = id + "-" + name;
      node.className = "evo-switcher__pane evo-switcher__pane--" + name;
      node.setAttribute("role", "tabpanel");
      node.setAttribute("aria-labelledby", id + "-tab-" + name);
      return node;
    }

    function wrapDeck() {
      tabBar = document.createElement("div");
      tabBar.className = "evo-presets evo-switcher__tabs";
      tabBar.setAttribute("role", "tablist");
      tabBar.setAttribute("aria-label", "Settings sections");
      tabBar.innerHTML = settingsTabs.map(name => `<button type="button" class="evo-preset evo-switcher__tab" role="tab" id="${id}-tab-${name}"`
        + ` data-evo-controlled data-evo-settings-tab="${name}" aria-controls="${id}-${name}" aria-selected="false" tabindex="-1"><span class="evo-switcher__tab-label">${name === "app" ? "" : "Appearance"}</span></button>`).join("");
      appearancePane = settingsPane("appearance");
      appPane = settingsPane("app");
      // The app's own settings render into appCustom (display: contents), so they lay out exactly as when they owned the pane.
      appCustom = document.createElement("div");
      appCustom.className = "evo-switcher__app-custom";
      appCustom.setAttribute("data-evo-app-custom", "");
      appPane.append(appCustom);
      appearancePane.append(...panel.childNodes);
      const band = document.createElement("div");
      band.className = "evo-switcher__tabbar";
      band.append(tabBar);
      panel.append(band, appearancePane, appPane);
      panel.classList.add("evo-switcher__panel--tabbed");
      deckLabel("Settings");
    }

    function unwrapDeck() {
      panel.append(...appearancePane.childNodes);
      tabBar.parentElement.remove();
      appearancePane.remove();
      appPane.remove();
      tabBar = appearancePane = appPane = appCustom = null;
      currentTab = "appearance";
      panel.classList.remove("evo-switcher__panel--tabbed");
      deckLabel("Appearance");
    }

    function teardownApp() {
      if (!appRendered) return;
      appRendered = false;
      const cleanup = appCleanup;
      appCleanup = null;
      try { cleanup?.(); } catch (error) { console.error(error); }
      appCustom?.replaceChildren();
      if (settingsOwners.get(app)?.host === host) settingsOwners.delete(app);
    }

    // One deck renders an app's tab at a time, so ids and moved elements never appear twice.
    function renderApp() {
      if (!settings || signal.aborted) return;
      teardownApp();
      const owner = settingsOwners.get(app);
      if (owner && owner.host !== host) owner.teardown();
      settingsOwners.set(app, { host, teardown: teardownApp, close: closeDeck });
      appRendered = true;
      settingsRevision = settings.revision;
      const entry = settings;
      const context = {
        app, panel, close: closeDeck, open: tab => controller.open(tab),
        get label() { return entry.label; }, get tab() { return currentTab; }
      };
      try {
        const cleanup = entry.render(appCustom, context);
        appCleanup = typeof cleanup === "function" ? cleanup : null;
      } catch (error) { console.error(error); }
      init(appCustom);
    }

    const ensureApp = () => { if (settings && (!appRendered || settingsRevision !== settings.revision)) renderApp(); };

    function showTab(tab, focus = false, announce = false) {
      if (!tabBar) return;
      const changed = settingsTabs.includes(tab) && tab !== currentTab;
      if (settingsTabs.includes(tab)) currentTab = tab;
      for (const name of settingsTabs) {
        const button = tabButton(name);
        button.setAttribute("aria-selected", String(name === currentTab));
        button.tabIndex = name === currentTab ? 0 : -1;
      }
      appearancePane.hidden = currentTab !== "appearance";
      appPane.hidden = currentTab !== "app";
      if (focus) tabButton(currentTab).focus({ preventScroll: true });
      // Showing the app tab on an open Cog re-reads Rail, so the Workspace folder is live when the user looks at it.
      if (changed && currentTab === "app" && hasWorkspace && panel.matches(":popover-open")) wsLoadState(false);
      if (announce && changed) host.dispatchEvent(new CustomEvent("evo:settings-tab", { bubbles: true, detail: { app, tab: currentTab } }));
    }

    /* Three shapes: no app settings and no Rail keeps the single Appearance deck (v1.16.0 markup); app settings alone give
       Appearance | <label> with only the app's settings; a real Rail (with or without app settings) adds the Workspace folder
       to that second tab, named after the app's settings label or else the launcher's name for this app. */
    function syncSettings() {
      if (signal.aborted) return;
      const next = appSettings.get(app) ?? null;
      const workspace = Boolean(wsTarget(false));
      if (next !== settings) teardownApp();
      if (!next && !workspace) {
        if (tabBar) {
          unwrapDeck();
          panel.style.removeProperty("height");
        }
        settings = null;
        hasWorkspace = false;
        return;
      }
      const fresh = !tabBar, gained = workspace && !hasWorkspace;
      if (fresh) wrapDeck();
      if (next && next !== settings) currentTab = next.defaultTab;
      settings = next;
      hasWorkspace = workspace;
      if (settings) appCustom.removeAttribute("hidden"); else appCustom.setAttribute("hidden", "");
      if (workspace) appPane.append(wsBuild());
      else ws.section?.remove();
      syncAppLabel();
      showTab(currentTab);
      if (panel.matches(":popover-open")) {
        ensureApp();
        reposition();
        if (gained) wsLoadState(false);
      } else if (settings && settingsRevision !== settings.revision) teardownApp();
    }
    // The launcher's friendly name for this app ("Portfolio", "Links"), else "App"; /launcher.json names win (v1.19.1).
    function appName() {
      const key = launcherAppId(wsAppId() || app);
      return dynamicLauncherCatalog.get(key)?.name || launcherCatalog.find(item => item.id === key)?.name || "App";
    }
    function syncAppLabel() {
      if (!tabBar) return;
      const label = settings ? settings.label : appName();
      const button = tabButton("app");
      if (button.firstElementChild.textContent !== label) button.firstElementChild.textContent = label;
      button.title = label + " settings";
    }

    function apply(look) {
      const valid = validAppearance(look);
      if (signal.aborted || !look || Object.keys(valid).length !== Object.keys(look).length || !Object.keys(valid).length) return false;
      if (!isActive()) restore(app, context);
      appearanceRevision++;
      saveAppearance(context, valid);
      if (has(valid, "topbar")) showTopbar(valid.topbar);
      set(valid);
      syncAppearance(context, false);
      if (has(valid, "topbar")) keepDeckReachable();
      return true;
    }

    function reset() {
      if (signal.aborted) return;
      for (const key of Object.keys(appearanceFields)) appearanceStorage(appearanceKey(key, context), null);
      restore(app, context);
      syncAppearance(context, true);
      keepDeckReachable();
    }

    function keepDeckReachable() {
      if (!document.body) return;
      const wasOpen = panel.matches(":popover-open");
      const replacement = refreshFloatingSwitcher();
      if (wasOpen && !usableTrigger(trigger)) {
        if (panel.matches(":popover-open")) panel.hidePopover();
        replacement?.focus({ preventScroll: true });
      }
    }

    // The paired accent chips follow the active world; its default chip clears data-accent so the accent tracks the world.
    function renderAccents(world) {
      if (accentWorld === world) return;
      accentWorld = world;
      const { accent: base, accents } = DATA.worlds[world];
      accentRow.innerHTML = [...new Set([base, ...accents])].filter(key => has(DATA.accents, key)).map(key => {
        const item = DATA.accents[key];
        return `<button type="button" class="evo-switcher__accent" data-evo-look="accent" data-value="${key === base ? "" : key}" data-accent-key="${key}" aria-pressed="false" style="--sw:${item.base}">`
          + `<span class="evo-switcher__swatch" aria-hidden="true"></span>${html(item.name)}${key === base ? ' <span class="evo-switcher__default">default</span>' : ""}</button>`;
      }).join("");
    }

    function render() {
      const look = state();
      renderAccents(look.world);
      for (const button of panel.querySelectorAll("[data-evo-look]")) {
        const key = button.dataset.evoLook;
        const pressed = key === "accent" ? button.dataset.accentKey === look.accent : button.dataset.value === look[key];
        button.setAttribute("aria-pressed", String(pressed));
      }
      // One tab stop per group: the pressed key, or the first key when none is pressed.
      for (const group of panel.querySelectorAll('[role="group"]')) {
        const items = [...group.querySelectorAll("[data-evo-look]")];
        const current = items.find(item => item.getAttribute("aria-pressed") === "true") || items[0];
        for (const item of items) item.tabIndex = item === current ? 0 : -1;
      }
      worldName.textContent = DATA.worlds[look.world].name;
      accentName.textContent = DATA.accents[look.accent]?.name ?? "";
      accent.value = root.getAttribute("data-accent") || "";
      angle.value = String(look.angle);
      angle.setAttribute("aria-valuetext", angle.value + " degrees");
      angleLabel.textContent = angle.value + "°";
      grain.checked = look.grain;
      for (const [key, control] of toastControls) control.value = look[key];
      if (topbar) topbar.checked = topbarShown(topbarHost());
    }

    // Arrow keys move along a segment or the accent row; Up and Down move by visual row in the 2-column world grid.
    function step(button, key) {
      const items = [...button.parentElement.querySelectorAll("[data-evo-look]")];
      const index = items.indexOf(button);
      if (key === "Home") return items[0];
      if (key === "End") return items.at(-1);
      if (button.dataset.evoLook === "world" && (key === "ArrowUp" || key === "ArrowDown")) {
        const from = button.getBoundingClientRect();
        const down = key === "ArrowDown";
        return items.filter(item => {
          const top = item.getBoundingClientRect().top;
          return down ? top > from.top + 2 : top < from.top - 2;
        }).sort((a, b) => {
          const ra = a.getBoundingClientRect();
          const rb = b.getBoundingClientRect();
          return Math.abs(ra.top - from.top) - Math.abs(rb.top - from.top) || Math.abs(ra.left - from.left) - Math.abs(rb.left - from.left);
        })[0];
      }
      const forward = key === "ArrowRight" || key === "ArrowDown";
      return items[(index + (forward ? 1 : -1) + items.length) % items.length];
    }

    // v1.16.1: a tabbed deck grows to fit its tallest tab (the tab bar no longer costs the Appearance deck a scroll),
    // up to the viewport; both tabs share that height so switching never jumps.
    function sizeDeck() {
      if (!tabBar) { panel.style.removeProperty("height"); return; }
      const natural = pane => {
        const hidden = pane.hidden;
        pane.hidden = false;
        const height = pane.scrollHeight;
        pane.hidden = hidden;
        return height;
      };
      const chrome = panel.offsetHeight - panel.clientHeight + tabBar.parentElement.offsetHeight;
      panel.style.height = Math.ceil(chrome + Math.max(natural(appearancePane), natural(appPane))) + "px";
    }
    const reposition = () => {
      if (!panel.matches(":popover-open")) return;
      sizeDeck();
      anchorPanel(panel, trigger, tabBar ? "calc(100dvh - 16px)" : "min(90dvh, 810px)");
    };

    /* v1.18.0 Workspace folder: one shared override of the folder this app's Rail and Cloudroom turns run in, saved in
       EvoRail (never localStorage). It lives in the Cog's second tab and only exists when a Rail is really configured
       (explicit railUrl, a registered Evo.railTransport or a *.ts.net host), so an offline page never asks Rail and keeps
       its exact single Appearance deck. The section is built once, on first need, and moves with the second tab. The VM
       test nodes lack dataset and classList, so this block reads and writes attributes only. */
    const ws = { section: null };
    function wsBuild() {
      if (ws.section) return ws.section;
      const section = document.createElement("section");
      section.className = "evo-switcher__workspace";
      section.setAttribute("data-evo-workspace", "");
      section.setAttribute("aria-labelledby", id + "-ws-title");
      section.innerHTML = `<div class="evo-switcher__ws-head"><span class="evo-switcher__label" id="${id}-ws-title">Workspace folder</span><span class="evo-switcher__ws-badge" data-evo-ws-badge data-state="auto">Auto</span></div>
          <div class="evo-switcher__ws-default"><span class="evo-switcher__ws-key">Default <span class="evo-switcher__ws-source" data-evo-ws-source>auto</span></span><span class="evo-switcher__ws-path" data-evo-ws-default title="Automatic (Rail)">Automatic (Rail)</span></div>
          <label class="evo-field evo-switcher__ws-field"><span class="evo-switcher__ws-key">Override path</span><input type="text" class="evo-input evo-switcher__ws-input" name="workspaceRepoPath" autocomplete="off" spellcheck="false" placeholder="project/folder"></label>
          <div class="evo-switcher__ws-status" role="status" aria-live="polite" data-evo-ws-status data-tone="muted"><i class="evo-switcher__ws-dot" aria-hidden="true"></i><span data-evo-ws-message>Evo Rail not connected on this page.</span></div>
          <div class="evo-switcher__ws-actions"><button type="button" class="evo-key evo-key--sm evo-key--primary evo-switcher__ws-save" data-evo-ws-save disabled>Save</button><button type="button" class="evo-key evo-key--sm evo-switcher__ws-reset" data-evo-ws-reset disabled>Reset to default</button></div>`;
      Object.assign(ws, {
        section, badge: section.querySelector("[data-evo-ws-badge]"), source: section.querySelector("[data-evo-ws-source]"),
        path: section.querySelector("[data-evo-ws-default]"), input: section.querySelector('[name="workspaceRepoPath"]'),
        status: section.querySelector("[data-evo-ws-status]"), message: section.querySelector("[data-evo-ws-message]"),
        save: section.querySelector("[data-evo-ws-save]"), reset: section.querySelector("[data-evo-ws-reset]")
      });
      ws.input.addEventListener("input", () => { wsDirty = true; wsSchedulePreview(); }, { signal });
      ws.input.addEventListener("keydown", event => {
        if (event.key !== "Enter" || event.isComposing) return;
        event.preventDefault();
        wsSave();
      }, { signal });
      ws.save.addEventListener("click", wsSave, { signal });
      ws.reset.addEventListener("click", wsReset, { signal });
      wsPaint();
      return section;
    }
    const WS_NOT_CONNECTED = ["muted", "Evo Rail not connected on this page."];
    const WS_UNREACHABLE = ["caution", "Evo Rail unreachable — using app default."];
    const WS_CLOUDROOM_DOWN = ["caution", "Cloudroom CLI unavailable — cannot validate right now."];
    const WS_ERRORS = {
      invalid_app_id: ["negative", "Invalid app ID for workspace override."],
      invalid_repo_path: ["negative", "Path must be a folder inside the workspace."],
      project_not_found: ["negative", "No Cloudroom project matches this folder."],
      ambiguous_project: ["negative", "Multiple Cloudroom projects match this folder."],
      cloudroom_unavailable: WS_CLOUDROOM_DOWN,
      invalid_response: ["caution", "Evo Rail returned an invalid workspace payload — keeping current state."]
    };
    // Loads and previews keep separate counters: typing never discards a GET that is confirming Rail's saved state.
    let wsLoadSeq = 0, wsPreviewSeq = 0, wsBusy = false, wsDirty = false, wsTimer = 0, wsPreview = null, wsLoad = null;
    let wsShown = null;
    const wsRail = () => options.railUrl !== undefined ? options.railUrl : host.getAttribute("data-rail-url") ?? root.getAttribute("data-evo-rail-url");
    const wsAppId = () => {
      const id = [options.workspaceAppId, host.getAttribute("data-workspace-app"), app !== "default" ? app : null, workspaceBridge.defaultAppId(), resolveAppId(), app]
        .find(value => typeof value === "string" && value.trim());
      return workspaceBridge.validAppId(id?.trim()) ? id.trim() : null;
    };
    // The confirmed state for this app on this Cog's Rail (one bucket per Rail and app).
    const wsState = () => { const id = wsAppId(); return id ? workspaceBridge.getOverride(wsTarget(true), id) : null; };
    const wsDraft = () => String(ws.input?.value ?? "").trim();
    const wsSaved = state => state?.hasOverride
      ? String(state.override?.repoPath || state.override?.workspacePath || state.effectiveRepoPath || state.effectiveWorkspacePath || "") : "";
    const wsProject = project => String(project?.projectName || project?.projectId || "Cloudroom project");
    // The status a confirmed Rail state reads as on its own.
    function wsBase(state) {
      if (!state) return WS_NOT_CONNECTED;
      const project = state.project || {};
      if (project.error === "cloudroom_unavailable") return WS_CLOUDROOM_DOWN;
      if (project.error) return ["caution", "Cloudroom check failed · " + String(project.error)];
      if (state.hasOverride) return project.matched ? ["positive", "Override active · " + wsProject(project)] : ["caution", "Override saved · no Cloudroom project matches it."];
      if (project.matched) return project.fallbackUsed ? ["caution", "Fallback · " + wsProject(project)] : ["positive", "Matched · " + wsProject(project)];
      return ["muted", "No Cloudroom project matches the default folder."];
    }
    function wsError(result) {
      const code = typeof result.data?.error === "string" ? result.data.error : "";
      if (code === "invalid_repo_path") {
        const detail = [result.data.message, result.data.detail].find(value => typeof value === "string" && value.trim());
        return ["negative", detail ? detail.trim().slice(0, 240) : WS_ERRORS.invalid_repo_path[1]];
      }
      if (has(WS_ERRORS, code)) return WS_ERRORS[code];
      if (result.status === 403) return ["negative", "Evo Rail rejected this origin or Tailnet request."];
      if (result.status === 503) return WS_CLOUDROOM_DOWN;
      return ["caution", "Evo Rail returned HTTP " + result.status + " — using app default."];
    }
    // Paints the badge, default row, input and buttons from the bridge's confirmed state plus the status line.
    function wsPaint(status) {
      if (status) wsShown = status;
      if (!ws.section) return;
      const state = wsState();
      const saved = wsSaved(state);
      ws.badge.textContent = state?.hasOverride ? "Override" : "Auto";
      ws.badge.setAttribute("data-state", state?.hasOverride ? "override" : "auto");
      const effective = String(state?.effectiveRepoPath || state?.effectiveWorkspacePath || "");
      const tip = [effective, state?.project?.matched ? wsProject(state.project) : ""].filter(Boolean).join(" · ");
      if (tip) ws.badge.setAttribute("title", tip); else ws.badge.removeAttribute("title");
      ws.source.textContent = String(state?.defaultSource || "auto");
      const id = wsAppId();
      const shown = String(state?.defaultRepoPath || state?.defaultWorkspacePath || (id && workspaceBridge.configuredRepoPath(id)) || "Automatic (Rail)");
      ws.path.textContent = shown;
      ws.path.setAttribute("title", String(state?.defaultWorkspacePath || shown));
      if (!wsDirty && ws.input.value !== saved) ws.input.value = saved;
      const draft = wsDraft();
      ws.save.disabled = wsBusy || !draft || draft === saved;
      ws.reset.disabled = wsBusy || !(state?.hasOverride || draft);
      if (wsBusy) ws.status.setAttribute("aria-busy", "true"); else ws.status.removeAttribute("aria-busy");
      const [tone, text] = wsShown || wsBase(state);
      ws.status.setAttribute("data-tone", tone);
      ws.message.textContent = text;
    }
    const wsTarget = allowLoopback => { const id = wsAppId(); return id ? workspaceBridge.resolveRailTarget(id, wsRail(), allowLoopback) : null; };
    function wsCancelPreview() {
      if (wsTimer) clearTimeout(wsTimer);
      wsTimer = 0;
      wsPreview?.abort();
      wsPreview = null;
    }
    /* GET the confirmed state through the bridge, which drops it if a write overlapped. Only a newer load makes this answer
       stale here; while a draft is being typed the GET still updates the badge, default and buttons but leaves the draft
       and its preview status alone. */
    async function wsLoadState(allowLoopback) {
      if (signal.aborted || !ws.section) return;
      const id = wsAppId();
      if (!id) { wsPaint(WS_ERRORS.invalid_app_id); return; }
      const target = wsTarget(allowLoopback);
      if (!target) { if (allowLoopback) wsPaint(WS_NOT_CONNECTED); return; }
      if (wsBusy) return;
      wsLoad?.abort();
      const load = wsLoad = new AbortController();
      const seq = ++wsLoadSeq;
      const current = () => seq === wsLoadSeq && !load.signal.aborted && !signal.aborted;
      if (!wsDirty) wsPaint(["muted", "Checking Cloudroom project…"]);
      let result;
      try { result = await workspaceBridge.read(target, id, load.signal); } catch {
        if (current()) wsPaint(wsDirty || wsBusy ? undefined : WS_UNREACHABLE);
        return;
      }
      if (!current()) return;
      if (wsBusy) { wsPaint(); return; }
      // A blank or already-saved draft has no preview of its own: re-read it against the state that just arrived.
      if (wsDirty) { if (!wsDraft() || wsDraft() === wsSaved(wsState())) wsSchedulePreview(); else wsPaint(); return; }
      wsPaint(result.ok || result.stale ? wsBase(wsState()) : wsError(result));
    }
    // Debounced dryRun: shows whether the typed folder matches a Cloudroom project; never touches the saved state.
    function wsSchedulePreview() {
      wsCancelPreview();
      const state = wsState(), draft = wsDraft();
      if (!draft) { wsPaint(state?.hasOverride ? ["muted", "Click Reset to default to remove the saved override."] : wsBase(state)); return; }
      if (draft === wsSaved(state)) { wsPaint(wsBase(state)); return; }
      if (wsBusy) { wsPaint(); return; }
      const id = wsAppId(), target = wsTarget(true);
      if (!id) { wsPaint(WS_ERRORS.invalid_app_id); return; }
      if (!target) { wsPaint(WS_NOT_CONNECTED); return; }
      wsPaint();
      wsTimer = setTimeout(async () => {
        wsTimer = 0;
        const preview = wsPreview = new AbortController();
        const seq = ++wsPreviewSeq;
        wsPaint(["muted", "Checking Cloudroom project…"]);
        let result;
        try { result = await workspaceBridge.request(target, id, "PUT", { repoPath: draft, dryRun: true }, preview.signal); } catch {
          if (seq === wsPreviewSeq && !preview.signal.aborted && !signal.aborted) wsPaint(WS_UNREACHABLE);
          return;
        }
        if (seq !== wsPreviewSeq || preview.signal.aborted || signal.aborted) return;
        const project = result.data?.project;
        if (!result.ok) wsPaint(wsError(result));
        else if (project?.error === "cloudroom_unavailable") wsPaint(WS_CLOUDROOM_DOWN);
        else if (project?.matched) wsPaint(["positive", "Valid match · " + wsProject(project) + " (not saved)"]);
        else wsPaint(WS_ERRORS.project_not_found);
      }, 350);
    }
    /* Save (PUT) and Reset (DELETE) go through the bridge, which serializes them per Rail and app on its own timeout, so
       closing the Cog mid-write still stores Rail's answer (only this repaint is skipped). A draft typed while the write
       was in flight is kept, stays dirty and gets its own preview. */
    async function wsWriteState(method, body) {
      const id = wsAppId(), target = wsTarget(true);
      if (!id) { wsPaint(WS_ERRORS.invalid_app_id); return; }
      if (!target) { wsPaint(WS_NOT_CONNECTED); return; }
      wsCancelPreview();
      wsLoad?.abort();
      wsBusy = true;
      const submitted = method === "PUT" ? body.repoPath : "";
      wsPaint(["muted", method === "PUT" ? "Saving override…" : "Resetting to default…"]);
      let result;
      try { result = await (method === "PUT" ? workspaceBridge.save(target, id, submitted) : workspaceBridge.reset(target, id)); } catch {
        wsBusy = false;
        if (signal.aborted) return;
        const unchanged = wsDraft() === submitted;
        if (method === "DELETE" && unchanged) wsDirty = false;
        if (!unchanged) { wsDirty = true; wsPaint(WS_UNREACHABLE); wsSchedulePreview(); return; }
        wsPaint(WS_UNREACHABLE);
        return;
      }
      wsBusy = false;
      if (signal.aborted) return;
      const unchanged = wsDraft() === submitted;
      if (result.ok || method === "DELETE") { if (unchanged) wsDirty = false; }
      if (!unchanged) { wsDirty = true; wsPaint(result.ok ? wsBase(wsState()) : wsError(result)); wsSchedulePreview(); return; }
      wsPaint(result.ok ? wsBase(wsState()) : wsError(result));
    }
    function wsSave() {
      const draft = wsDraft();
      if (!draft || wsBusy || draft === wsSaved(wsState())) return;
      wsWriteState("PUT", { repoPath: draft, dryRun: false });
    }
    // Reset clears the field at once (the draft is discarded on purpose), then sends idempotent DELETE if an override is known or not yet loaded.
    function wsReset() {
      if (wsBusy) return;
      const state = wsState();
      wsCancelPreview();
      ws.input.value = "";
      if (state?.hasOverride || (!state && wsTarget(true))) { wsDirty = true; wsWriteState("DELETE", null); return; }
      wsDirty = false;
      wsPaint(wsBase(state));
    }
    /* A sibling switcher (or another deck) saved or reset on this Cog's Rail: show it here too. A draft being typed keeps
       its text and its preview status; only the badge, default row and buttons repaint. */
    root.addEventListener("evo:workspace-change", event => {
      if (!ws.section) return;
      const id = wsAppId(), target = wsTarget(true);
      if (!id || !target || String(event.detail?.appId ?? "").toLowerCase() !== id.toLowerCase()) return;
      if (!workspaceBridge.sameRail(event.detail?.railUrl, target.baseUrl)) return;
      if (wsDirty && wsDraft() === wsSaved(wsState())) { wsDirty = false; wsCancelPreview(); }
      wsPaint(wsBusy || wsDirty ? undefined : wsBase(wsState()));
    }, { signal });
    signal.addEventListener("abort", () => { wsCancelPreview(); wsLoad?.abort(); }, { once: true });

    trigger.addEventListener("click", () => trigger.focus({ preventScroll: true }), { signal });
    panel.addEventListener("beforetoggle", event => {
      trigger.setAttribute("aria-expanded", String(event.newState === "open"));
      if (event.newState === "open") {
        // A Rail attribute set since the last sync (host data-rail-url, <html data-evo-rail-url>) shows or hides the folder.
        if (Boolean(wsTarget(false)) !== hasWorkspace) syncSettings();
        ensureApp();
        // Only a real Rail (explicit URL, registered transport or *.ts.net) is asked, and only when this deck shows the folder.
        if (hasWorkspace) wsLoadState(false);
      } else wsCancelPreview();
    }, { signal });
    panel.addEventListener("toggle", reposition, { signal });
    window.addEventListener("resize", reposition, { signal });
    window.addEventListener("scroll", reposition, { capture: true, passive: true, signal });
    panel.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        // An open combobox, menu or date picker inside the app tab closes itself first.
        // Only controls inside the app tab count: the deck host itself is an .evo-popover with an expanded Cog.
        const nested = appPane?.contains(event.target) && (event.target.closest?.('[aria-expanded="true"]')
          || (event.target.matches?.(".evo-combobox__input") && event.target.value ? event.target : null)
          || event.target.closest?.("[data-evo-menu], .evo-combobox, .evo-date, [data-evo-date]")?.querySelector('[aria-expanded="true"]'));
        if (event.defaultPrevented || (nested && appPane.contains(nested))) return;
        event.preventDefault();
        event.stopPropagation();
        panel.hidePopover();
        trigger.focus({ preventScroll: true });
        return;
      }
      const settingsKey = event.target.closest?.(".evo-switcher__tab");
      if (settingsKey && tabBar?.contains(settingsKey) && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
        event.preventDefault();
        const index = settingsTabs.indexOf(settingsKey.dataset.evoSettingsTab);
        showTab(event.key === "Home" ? settingsTabs[0] : event.key === "End" ? settingsTabs.at(-1)
          : settingsTabs[(index + (event.key === "ArrowRight" ? 1 : -1) + settingsTabs.length) % settingsTabs.length], true, true);
        return;
      }
      const button = event.target.closest?.("[data-evo-look]");
      if (!button || appPane?.contains(button) || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const target = step(button, event.key);
      if (target) {
        for (const item of button.parentElement.querySelectorAll("[data-evo-look]")) item.tabIndex = item === target ? 0 : -1;
        target.focus();
      }
    }, { signal });
    panel.addEventListener("click", event => {
      const settingsKey = event.target.closest?.(".evo-switcher__tab");
      if (settingsKey && tabBar?.contains(settingsKey)) { showTab(settingsKey.dataset.evoSettingsTab, true, true); return; }
      const button = event.target.closest?.("[data-evo-look]");
      if (button && !appPane?.contains(button)) apply({ [button.dataset.evoLook]: button.dataset.value });
    }, { signal });
    accent.addEventListener("change", () => apply({ accent: accent.value }), { signal });
    angle.addEventListener("input", () => apply({ angle: Number(angle.value) }), { signal });
    grain.addEventListener("change", () => apply({ grain: grain.checked }), { signal });
    topbar?.addEventListener("change", () => apply({ topbar: topbar.checked }), { signal });
    for (const [key, control] of toastControls) {
      control.addEventListener("change", () => {
        if (apply({ [key]: control.value })) toast({ title: "Toast preview", duration: 2600 });
      }, { signal });
    }
    resetButton.addEventListener("click", reset, { signal });
    root.addEventListener("evo:change", render, { signal });
    root.addEventListener("evo:settings", event => { if (event.detail?.app === app) syncSettings(); }, { signal });
    // An Evo.railTransport registered after this Cog mounted gives it the Workspace folder tab at once.
    root.addEventListener("evo:rail-register", () => { if (!hasWorkspace) syncSettings(); }, { signal });
    // A /launcher.json name that lands after mount relabels the default (launcher-derived) app tab; an explicit label stays.
    document.addEventListener?.("evo:launcher-catalog", syncAppLabel, { signal });
    render();
    syncSettings();
    if (context.syncUrl && host !== floatingSwitcher) syncRestore(context, signal);

    const controller = {
      set: apply, reset,
      /* v1.16.0: opens the deck, on "appearance" or "app" when the app registered settings. */
      open(tab) {
        if (signal.aborted) return false;
        if (tabBar) showTab(tab);
        if (!panel.matches(":popover-open")) {
          try { panel.showPopover(); } catch { return false; }
        }
        (tabBar ? tabButton(currentTab) : panel.querySelector('[data-evo-look][tabindex="0"]'))?.focus({ preventScroll: true });
        return true;
      },
      close: closeDeck,
      get tab() { return tabBar ? currentTab : "appearance"; },
      destroy() {
        if (signal.aborted) return;
        teardownApp();
        lifetime.abort();
        host.replaceChildren();
        host.classList.remove("evo-popover", "evo-switcher");
        switchers.delete(host);
      }
    };
    switchers.set(host, controller);
    switcherContexts.set(host, context);
    return controller;
  }

  /* Public demo catalog. The private Evo directory stays in the design-system repo.
     data-src="builtin" still skips the network fetch. */
  const launcherCatalog = [
    ["inference-lab", "Inference Lab", "Recorded local races", "Projects", "/", true, true]
  ].map(([id, name, sub, group, path, newTab = false, pinned = false]) => ({ id, name, sub, group, path, newTab, pinned }));
  /* One stroke icon per app on a 24-unit grid; unknown ids fall back to a 2x2 grid glyph. */
  const launcherIcons = {
    "inference-lab": '<rect x="4" y="4" width="16" height="16" rx="4.6"/><path d="M8.4 8.6h7.2M8.4 12h4.2M8.4 15.4h7.2"/>'
  };
  const genericLauncherIcon = '<rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>';
  const launcherSvg = (inner, size) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`;
  const launcherGlyphs = {
    search: launcherSvg('<circle cx="11" cy="11" r="6.4"/><path d="m16 16 4 4"/>', 16),
    star: launcherSvg('<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"/>', 16),
    ext: launcherSvg('<path d="M14 4.5h5.5V10"/><path d="m19.5 4.5-8 8"/><path d="M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"/>', 15),
    arrow: launcherSvg('<path d="M5 12h14M13 6l6 6-6 6"/>', 14),
    dots: '<svg class="evo-launcher__dots" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false">'
      + [6, 12, 18].flatMap(y => [6, 12, 18].map(x => `<circle cx="${x}" cy="${y}" r="1.75"/>`)).join("") + "</svg>"
  };
  const launcherColumns = [["Today", "Machine", "Reference"], ["Agents", "Projects"]];
  const launcherDefaultPins = ["inference-lab"];
  const launchers = new WeakMap();
  let launcherId = 0;
  const launcherText = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

  /* v1.19.1 launcher.json iconSvg: inner markup on the 24-unit grid (the launcherIcons format). Fail-closed: only plain
     geometry elements with allowlisted attributes and values survive, and the output is rebuilt from the parsed tokens, so
     no input byte reaches innerHTML or a favicon. Anything else (comments, text, unknown tags or attributes) returns null.
     EVO OS Doctor compiles this exact block out of dist/evo-os.js (launcherSafeSvg, launcherHref, launcherApps and
     launcherAliasTable), so its row and alias rules can never drift from the runtime's. Keep the block self-contained
     (no helpers from outside it) and keep exactly one pair of markers. */
  /* launcher-safe-svg:begin */
  const launcherSafeSvg = (() => {
    const num = /^-?(?:\d+\.?\d*|\.\d+)$/, positive = /^(?:\d+\.?\d*|\.\d+)$/, paint = /^(?:none|currentColor|var\(--accent\))$/;
    const rules = Object.assign(Object.create(null), {
      d: /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+-]+$/,
      points: /^-?(?:\d+\.?\d*|\.\d+)(?:[\s,]+-?(?:\d+\.?\d*|\.\d+))*$/,
      fill: paint, stroke: paint,
      "stroke-width": positive, opacity: positive, "fill-opacity": positive, "stroke-opacity": positive,
      "stroke-linecap": /^(?:round|butt|square)$/, "stroke-linejoin": /^(?:round|miter|bevel)$/,
      "fill-rule": /^(?:nonzero|evenodd)$/, "clip-rule": /^(?:nonzero|evenodd)$/,
      "stroke-dasharray": /^(?:none|(?:\d+\.?\d*|\.\d+)(?:[\s,]+(?:\d+\.?\d*|\.\d+))*)$/
    });
    for (const name of ["x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r", "rx", "ry", "width", "height"]) rules[name] = num;
    const tags = new Set(["path", "circle", "rect", "line", "polyline", "polygon", "ellipse"]);
    // One element: <tag attrs/> or <tag attrs></tag>. Attribute values may not hold < or > (no allowed value needs them).
    const element = /<([A-Za-z][\w:.-]*)((?:[ \t\r\n]+[A-Za-z_:][\w:.-]*[ \t\r\n]*=[ \t\r\n]*(?:"[^"<>]*"|'[^'<>]*'))*)[ \t\r\n]*(\/?)>/y;
    const attribute = /[ \t\r\n]+([A-Za-z_:][\w:.-]*)[ \t\r\n]*=[ \t\r\n]*(?:"([^"<>]*)"|'([^'<>]*)')/y;
    return raw => {
      if (typeof raw !== "string" || raw.length > 4096 || !raw.trim()) return null;
      const out = [];
      let at = 0;
      while (true) {
        while (at < raw.length && " \t\r\n".includes(raw[at])) at++;
        if (at >= raw.length) break;
        element.lastIndex = at;
        const match = element.exec(raw);
        if (!match || !tags.has(match[1])) return null;
        at = element.lastIndex;
        if (!match[3]) {
          const close = new RegExp("[ \\t\\r\\n]*</" + match[1] + "[ \\t\\r\\n]*>", "y");
          close.lastIndex = at;
          if (!close.exec(raw)) return null;
          at = close.lastIndex;
        }
        const seen = new Set(), attrs = [];
        attribute.lastIndex = 0;
        for (let part; attribute.lastIndex < match[2].length;) {
          if (!(part = attribute.exec(match[2]))) return null;
          const name = part[1], value = part[2] ?? part[3];
          if (seen.has(name) || !(name in rules) || !rules[name].test(value)) return null;
          seen.add(name);
          attrs.push(" " + name + '="' + value.replace(/\s+/g, " ").trim() + '"');
        }
        out.push("<" + match[1] + attrs.join("") + "/>");
      }
      return out.length ? out.join("") : null;
    };
  })();

  /* Only a same-origin path ("/x", never "//x" or "/\x") or an absolute http(s) URL survives; javascript:, data: and the rest are dropped. */
  function launcherHref(value) {
    if (typeof value !== "string") return null;
    const text = value.trim();
    if (!text || /[\u0000-\u001f\u007f\s\\]/.test(text)) return null;
    if (text.startsWith("/")) return text.startsWith("//") ? null : text;
    if (!/^https?:\/\//i.test(text)) return null;
    try {
      const url = new URL(text);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
    } catch { return null; }
  }

  /* Accepts launcher.json ({ items }), a bare array, or the built-in shape; drops rows without a safe id, name and href.
     v1.19.1: optional iconSvg (sanitised), hue (degrees, normalised to 0-360) and aliases (lowercase ids, max 16). */
  function launcherApps(list) {
    const items = Array.isArray(list) ? list : Array.isArray(list?.items) ? list.items : [];
    const seen = new Set();
    const apps = [];
    for (const item of items) {
      if (!item || typeof item !== "object" || (item.kind && item.kind !== "app")) continue;
      // Ids are case-insensitive: "alpha" and "ALPHA" are one app (the first row wins), stored lowercase.
      const id = typeof item.id === "string" && /^[\w.-]{1,64}$/.test(item.id) ? item.id.toLowerCase() : null;
      const path = launcherHref(item.path ?? item.href ?? item.url);
      const name = typeof item.name === "string" ? item.name.trim().slice(0, 60) : "";
      if (!id || !path || !name || seen.has(id)) continue;
      seen.add(id);
      const group = typeof item.group === "string" && item.group.trim() ? item.group.trim().slice(0, 24) : "Evo";
      const app = { id, name, path, group, newTab: item.newTab === true, pinned: item.pinned === true,
        sub: typeof item.sub === "string" ? item.sub.trim().slice(0, 60) : "", order: Number.isFinite(item.order) ? item.order : apps.length };
      const iconSvg = launcherSafeSvg(item.iconSvg);
      if (iconSvg) app.iconSvg = iconSvg;
      if (typeof item.hue === "number" && Number.isFinite(item.hue)) app.hue = ((item.hue % 360) + 360) % 360;
      if (Array.isArray(item.aliases)) {
        const aliases = [...new Set(item.aliases.filter(alias => typeof alias === "string").map(alias => alias.trim().toLowerCase())
          .filter(alias => /^[\w.-]{1,64}$/.test(alias) && alias !== id))].slice(0, 16);
        if (aliases.length) app.aliases = aliases;
      }
      apps.push(app);
    }
    return apps.sort((a, b) => a.order - b.order);
  }

  /* Alias -> app id for apps in precedence order (launcherApps order): the first app to claim an alias keeps it. An alias
     is dropped when it is "app" (the generic glyph key), a reserved (built-in) app id, a built-in alias, or any listed
     app's own id. Null-prototype, own-property checks only, so "constructor" is just another alias. */
  function launcherAliasTable(apps, reservedIds, builtinAliases) {
    const ids = new Set(apps.map(app => app.id));
    const table = Object.create(null);
    for (const app of apps) for (const alias of app.aliases || []) {
      if (alias === "app" || reservedIds.has(alias) || Object.hasOwn(builtinAliases, alias) || ids.has(alias) || Object.hasOwn(table, alias)) continue;
      table[alias] = app.id;
    }
    return table;
  }
  /* launcher-safe-svg:end */

  /* v1.16.2 auto favicon: every page's browser tab shows its launcher icon on an always-dark tile tinted by the World, with a
     per-app hue so siblings in one launcher group differ by colour as well as shape. Pure math (no DOM probing), so Node and
     Chrome agree. Opt out with <html data-evo-favicon="off"> or a <link rel="icon" data-evo-favicon="keep">. */
  const launcherAliases = {};
  // OKLCH hue anchors in degrees; siblings in each launcher group sit at least 40 degrees apart.
  const launcherHues = { "inference-lab": 210 };
  const faviconFloor = 5.5;
  let faviconOverride = null;
  // Launchers mounted with a programmatic { current }, by host, in mount order; destroy() removes its own entry.
  const launcherCurrents = new Map();
  /* v1.19.1 runtime tables filled from /launcher.json (or setApps / options.apps), so promoting an app needs no EVO OS
     release. The built-in tables above stay immutable; a dynamic icon or hue wins over the built-in one for the same id, but
     a built-in alias always wins and no dynamic alias may claim a built-in app id. */
  const dynamicLauncherIcons = Object.create(null), dynamicLauncherHues = Object.create(null), dynamicLauncherAliases = Object.create(null);
  const dynamicLauncherCatalog = new Map();
  const launcherBuiltinIds = new Set(launcherCatalog.map(app => app.id));
  const launcherAppId = id => {
    if (typeof id !== "string" || !id.trim()) return null;
    const key = id.trim().toLowerCase();
    return has(launcherAliases, key) ? launcherAliases[key] : has(dynamicLauncherAliases, key) ? dynamicLauncherAliases[key] : key;
  };
  const launcherIconOf = (id, app) => app?.iconSvg || (has(dynamicLauncherIcons, id) ? dynamicLauncherIcons[id] : has(launcherIcons, id) ? launcherIcons[id] : null);
  const launcherHueOf = id => has(dynamicLauncherHues, id) ? dynamicLauncherHues[id] : has(launcherHues, id) ? launcherHues[id] : undefined;

  /* Each launcher's dynamic snapshot (options.apps, setApps or a fetched /launcher.json; never the built-in fallback), by
     host in mount order. The tables are rebuilt from the live snapshots on every change, so setApps([Beta]) retires Alpha
     and destroy() retires the launcher's apps. A later launcher wins an id; aliases go to the first claim in that order. */
  const dynamicLauncherSources = new Map();
  let dynamicLauncherSignature = "[[],[]]";
  function setDynamicLauncherSource(host, apps) {
    if (apps) dynamicLauncherSources.set(host, apps); else dynamicLauncherSources.delete(host);
    const merged = new Map();
    for (const list of dynamicLauncherSources.values()) {
      if (!list) continue;
      for (const app of list) { merged.delete(app.id); merged.set(app.id, app); }
    }
    const list = [...merged.values()];
    const aliases = launcherAliasTable(list, launcherBuiltinIds, launcherAliases);
    const signature = JSON.stringify([list.map(app => [app.id, app.name, app.path, app.group, app.sub, app.iconSvg ?? null, app.hue ?? null]), Object.entries(aliases)]);
    if (signature === dynamicLauncherSignature) return false;
    dynamicLauncherSignature = signature;
    dynamicLauncherCatalog.clear();
    for (const table of [dynamicLauncherIcons, dynamicLauncherHues, dynamicLauncherAliases]) for (const key of Object.keys(table)) delete table[key];
    for (const app of list) {
      dynamicLauncherCatalog.set(app.id, { id: app.id, name: app.name, path: app.path, group: app.group, sub: app.sub });
      if (app.iconSvg) dynamicLauncherIcons[app.id] = app.iconSvg;
      if (app.hue !== undefined) dynamicLauncherHues[app.id] = app.hue;
    }
    Object.assign(dynamicLauncherAliases, aliases);
    syncFavicon();
    if (typeof document.dispatchEvent === "function" && typeof CustomEvent === "function") {
      document.dispatchEvent(new CustomEvent("evo:launcher-catalog", { detail: { apps: list.map(app => app.id) } }));
    }
    return true;
  }

  const linearOf = v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
  const srgbHex = rgb => "#" + rgb.map(v => Math.round(Math.max(0, Math.min(1, v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055)) * 255)
    .toString(16).padStart(2, "0")).join("");
  const mixHex = (a, b, t) => "#" + rgbOf(a).map((v, i) => Math.round(v + (rgbOf(b)[i] - v) * t).toString(16).padStart(2, "0")).join("");
  /* OKLCH to linear sRGB, stepping chroma down until the colour is inside the sRGB gamut. */
  function oklchLinear(l, c, h) {
    for (let chroma = c; ; chroma = Math.max(0, chroma - .004)) {
      const a = chroma * Math.cos(h * Math.PI / 180), b = chroma * Math.sin(h * Math.PI / 180);
      const lms = [l + .3963377774 * a + .2158037573 * b, l - .1055613458 * a - .0638541728 * b, l - .0894841775 * a - 1.291485548 * b].map(v => v ** 3);
      const rgb = [4.0767416621 * lms[0] - 3.3077115913 * lms[1] + .2309699292 * lms[2],
        -1.2684380046 * lms[0] + 2.6097574011 * lms[1] - .3413193965 * lms[2],
        -.0041960863 * lms[0] - .7034186147 * lms[1] + 1.707614701 * lms[2]];
      if (chroma === 0 || rgb.every(v => v >= -1e-6 && v <= 1 + 1e-6)) return rgb;
    }
  }
  function hueOf(color) {
    const [r, g, b] = rgbOf(color).map(v => linearOf(v / 255));
    const [l, m, s] = [.4122214708 * r + .5363325363 * g + .0514459929 * b, .2119034982 * r + .6806995451 * g + .1073969566 * b,
      .0883024619 * r + .2817188376 * g + .6299787005 * b].map(Math.cbrt);
    const a = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, bb = .0259040371 * l + .7827717662 * m - .808675766 * s;
    return (Math.atan2(bb, a) * 180 / Math.PI + 360) % 360;
  }

  /* The tile colours for one app under one look ({ world, accent }, default: the page's). The theme is ignored: tabs sit in
     browser chrome, so the tile is always dark. The app hue leans 12% toward the accent; the stroke is lifted until it clears
     5.5:1 against both ends of the tile gradient. */
  function faviconPalette(id, look = {}) {
    // Read straight from the look and <html> attributes (as state() does, minus its computed-style tokens), so no DOM styles are needed.
    const pageWorld = has(DATA.worlds, root.getAttribute("data-world")) ? root.getAttribute("data-world") : "ember";
    const pageAccent = has(DATA.accents, root.getAttribute("data-accent")) ? root.getAttribute("data-accent") : DATA.worlds[pageWorld].accent;
    const world = has(DATA.worlds, look?.world) ? look.world : pageWorld;
    const accent = has(DATA.accents, look?.accent) ? look.accent : world !== pageWorld ? DATA.worlds[world].accent : pageAccent;
    const tone = DATA.accents[accent].dark;
    const accentHue = hueOf(tone.fill);
    const anchor = launcherHueOf(id);
    const hue = anchor === undefined ? accentHue : (anchor + .12 * ((accentHue - anchor + 540) % 360 - 180) + 360) % 360;
    const { raised, well } = DATA.worlds[world].dark;
    const tint = srgbHex(oklchLinear(.42, .1, hue));
    const bgTop = mixHex(raised, tint, .16), bgBottom = mixHex(well, tint, .08);
    let stroke = "#ffffff";
    for (let l = .8; l <= 1; l += .02) {
      const candidate = srgbHex(oklchLinear(l, .17, hue));
      if (Math.min(contrast(candidate, bgTop), contrast(candidate, bgBottom)) >= faviconFloor) { stroke = candidate; break; }
    }
    return { id, world, accent, hue: Math.round(hue), bgTop, bgBottom, border: mixHex(raised, stroke, .28), stroke, dot: tone.ink || tone.fill };
  }

  /* A self-contained 32px SVG: concrete hex everywhere, because Chrome resolves no CSS variables inside a data: favicon. */
  function faviconSvg(id, look) {
    const key = launcherAppId(id);
    const own = key ? launcherIconOf(key) : null;
    // A known app keeps its hue even on the generic glyph; an unknown one takes the accent's.
    const p = faviconPalette(own || (key && launcherHueOf(key) !== undefined) ? key : null, look);
    const inner = (own || genericLauncherIcon).replace(/currentColor/g, p.stroke).replace(/var\(--accent\)/g, p.dot);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="evo-tile" x1="0" y1="0" x2="0" y2="1">'
      + `<stop offset="0" stop-color="${p.bgTop}"/><stop offset="1" stop-color="${p.bgBottom}"/></linearGradient></defs>`
      + `<rect x="1" y="1" width="30" height="30" rx="8" fill="url(#evo-tile)" stroke="${p.border}" stroke-width="1.25"/>`
      + `<g transform="translate(4 4)" fill="none" stroke="${p.stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
  }

  /* The app on a path. A longer catalog path wins. The bare root "/" names no app. */
  /* v1.19.1: the exact path wins over its -next preview. Order: (1) the longest catalog path under the raw path, unless the
     -next-stripped path reaches a longer one; (2) a first segment that -next stripping
     would change, matched exactly as an app id or alias (/retired-next/ is the app aliased "retired-next"); (3) the
     longest catalog path under the stripped path; (4) the stripped first segment as an app id or alias. */
  function pathApp() {
    const raw = String(window.location?.pathname || "").split("/").filter(Boolean).map(part => {
      try { part = decodeURIComponent(part); } catch { /* Keep the raw segment. */ }
      return part.toLowerCase();
    });
    if (!raw.length) return null;
    const stripped = raw.map(part => part.replace(/-next$/, ""));
    const longest = segments => {
      const path = "/" + segments.join("/") + "/";
      return [...dynamicLauncherCatalog.values(), ...launcherCatalog]
        .filter(app => app.path.startsWith("/") && app.path !== "/" && path.startsWith(app.path.toLowerCase()))
        .sort((a, b) => b.path.length - a.path.length)[0] || null;
    };
    const known = id => Boolean(id) && (launcherBuiltinIds.has(id) || has(launcherHues, id) || has(dynamicLauncherHues, id) || has(dynamicLauncherIcons, id) || dynamicLauncherCatalog.has(id));
    const rawHit = longest(raw), strippedHit = longest(stripped);
    if (rawHit && (!strippedHit || rawHit.path.length >= strippedHit.path.length)) return launcherAppId(rawHit.id);
    if (raw[0] !== stripped[0] && known(launcherAppId(raw[0]))) return launcherAppId(raw[0]);
    if (strippedHit) return launcherAppId(strippedHit.id);
    const first = launcherAppId(stripped[0]);
    return known(first) ? first : null;
  }

  /* Live DOM first, so a changed data-current or a newer data-evo-app always wins. The launcher read is the first one whose
     data-current is non-empty once trimmed (a blank data-current="" counts as absent), matching EVO OS Doctor's A.favicon.
     Launchers mounted with a programmatic { current } (no attribute to read) count only after them: the newest one whose
     host is still mounted. */
  function resolveAppId(explicit = faviconOverride) {
    const find = (selector, name) => document.querySelector?.(selector)?.getAttribute(name);
    const launcher = [...(document.querySelectorAll?.("[data-evo-launcher][data-current]") ?? [])]
      .map(node => node.getAttribute("data-current")).find(value => value?.trim());
    const mounted = [...launcherCurrents].reverse().find(([host]) => host.isConnected)?.[1];
    return [explicit, launcher, root.getAttribute("data-evo-app"), find("[data-evo-switcher][data-app]", "data-app"), mounted]
      .map(launcherAppId).find(Boolean) || pathApp();
  }

  /* Writes the favicon into one managed <link rel="icon">, replacing any other icon link; returns its href, or null when
     the page opted out or names no app at all. */
  function syncFavicon() {
    const head = document.head;
    if (!head || typeof document.querySelectorAll !== "function" || typeof document.createElement !== "function") return null;
    if (root.getAttribute("data-evo-favicon") === "off" || document.querySelector('link[rel~="icon" i][data-evo-favicon="keep"]')) return null;
    const id = resolveAppId();
    if (!id) {
      // The page stopped naming an app (its only launcher was destroyed): drop our icon rather than show a stale one.
      for (const node of document.querySelectorAll('link[rel~="icon" i][data-evo-favicon="managed"]')) node.remove();
      return null;
    }
    const href = "data:image/svg+xml," + encodeURIComponent(faviconSvg(id));
    let link = null;
    for (const node of document.querySelectorAll('link[rel~="icon" i]')) {
      if (!link && node.getAttribute("data-evo-favicon") === "managed") link = node;
      else node.remove();
    }
    if (!link) {
      link = document.createElement("link");
      for (const [name, value] of [["rel", "icon"], ["type", "image/svg+xml"], ["data-evo-favicon", "managed"]]) link.setAttribute(name, value);
      head.append(link);
    }
    if (link.getAttribute("href") !== href) link.setAttribute("href", href);
    return href;
  }

  /* Evo.setFavicon("crew") pins the tab to an app; setFavicon({ id: null }) returns to the page's own id; setFavicon() resyncs. */
  function setFavicon(value) {
    const id = typeof value === "string" || value === null ? value : value && typeof value === "object" && "id" in value ? value.id : undefined;
    if (id !== undefined) faviconOverride = launcherAppId(id);
    return syncFavicon();
  }

  function mountLauncher(host, options = {}) {
    if (!host || typeof host.querySelector !== "function") return null;
    if (launchers.has(host)) return launchers.get(host);
    const attr = name => host.getAttribute(name);
    const srcAttr = options.src ?? attr("data-src");
    const builtin = srcAttr === "builtin" || srcAttr === false;
    const src = builtin ? null : srcAttr || (/\.ts\.net$/i.test(window.location?.hostname || "") ? "/launcher.json" : null);
    const current = options.current ?? attr("data-current") ?? root.getAttribute("data-evo-app") ?? "";
    // Resolved at each render, so an alias that arrives later with /launcher.json still marks its app current.
    const isCurrent = app => {
      const want = launcherAppId(String(current));
      return Boolean(want) && launcherAppId(app.id) === want;
    };
    /* An explicit home ("/custom-home/" or an absolute URL) is kept whole and drives both the Home tile and the footer link. */
    const explicitHome = launcherHref(options.home ?? attr("data-home"));
    const homeUrl = explicitHome || "/";
    const storageKey = options.storageKey ?? attr("data-storage-key") ?? "evo.launcher.pins";
    const store = (() => { try { return window.localStorage; } catch { return null; } })();
    const lifetime = new AbortController();
    const { signal } = lifetime;
    // Only real payloads (options.apps, setApps, a fetched /launcher.json) become dynamic metadata; the built-in fallback never does.
    const fromOptions = options.apps ? launcherApps(options.apps) : [];
    let apps = fromOptions.length ? fromOptions : launcherApps(launcherCatalog);
    let loadSeq = 0;
    let query = "";
    const withForced = list => {
      const forced = apps.filter(app => app.pinned).map(app => app.id);
      return [...forced, ...list.filter(id => !forced.includes(id))];
    };
    const normalizePins = list => [...new Set(list.filter(id => typeof id === "string").map(id => id.trim().toLowerCase()).filter(Boolean))];
    let pins = withForced((() => {
      try {
        const saved = JSON.parse(store?.getItem(storageKey) ?? "null");
        return Array.isArray(saved) ? normalizePins(saved) : launcherDefaultPins.slice();
      } catch { return launcherDefaultPins.slice(); }
    })());

    let id;
    do { id = "evo-launcher-" + ++launcherId; } while (document.getElementById(id));
    host.classList.add("evo-launcher");
    host.innerHTML = `<button type="button" class="evo-launcher__trigger" popovertarget="${id}" aria-label="Evo apps" title="Evo apps" aria-haspopup="dialog" aria-expanded="false" aria-controls="${id}">${launcherGlyphs.dots}</button>`
      + `<div id="${id}" class="evo-launcher__panel" popover="auto" role="dialog" aria-label="Evo apps"></div>`;
    const trigger = host.firstElementChild;
    const panel = host.lastElementChild;
    const isOpen = () => panel.matches(":popover-open");
    const phone = () => window.matchMedia?.("(max-width: 640px)").matches;

    /* Absolute when Home is an absolute URL, so a page off the Tailnet (Studio on localhost) still opens the real apps. */
    const hrefOf = app => app.id === "evo-control-center" && explicitHome ? explicitHome
      : /^https?:/i.test(homeUrl) && app.path.startsWith("/") ? new URL(app.path, homeUrl).href : app.path;
    const byId = key => apps.find(app => app.id === key);
    const pinned = () => pins.map(byId).filter(Boolean);
    const isPinned = key => pins.includes(key);
    const savePins = () => { try { store?.setItem(storageKey, JSON.stringify(pins)); } catch { /* Pins stay for this page. */ } };
    const readPins = value => {
      try {
        const saved = typeof value === "string" ? JSON.parse(value) : value;
        return Array.isArray(saved) ? normalizePins(saved) : null;
      } catch { return null; }
    };
    const icon = (app, size) => `<span class="evo-launcher__icon" data-group="${launcherText(app.group)}" style="--s:${size}px">${launcherSvg(launcherIconOf(launcherAppId(app.id), app) || genericLauncherIcon, 24)}</span>`;
    const live = '<i class="evo-launcher__live" aria-hidden="true"></i>';
    const nav = (app, cls, inner) => `<a class="${cls} evo-launcher__nav" href="${launcherText(hrefOf(app))}" data-app="${launcherText(app.id)}"`
      + (app.newTab ? ' target="_blank" rel="noopener noreferrer"' : "") + (isCurrent(app) ? ' aria-current="page"' : "") + `>${inner}</a>`;
    const pinButton = app => {
      const on = isPinned(app.id);
      if (app.pinned) return "";
      return `<button type="button" class="evo-launcher__pin" tabindex="-1" data-pin="${launcherText(app.id)}" aria-pressed="${on}" aria-label="${on ? "Unpin" : "Pin"} ${launcherText(app.name)}" title="${on ? "Unpin" : "Pin"} (P)">${launcherGlyphs.star}</button>`;
    };
    const row = app => `<div class="evo-launcher__row${isCurrent(app) ? " is-current" : ""}" data-row="${launcherText(app.id)}">`
      + nav(app, "evo-launcher__row-main", `${icon(app, 30)}<span class="evo-launcher__text"><b>${launcherText(app.name)}</b>${app.sub ? `<small>${launcherText(app.sub)}</small>` : ""}</span>${isCurrent(app) ? live : ""}`)
      + `<span class="evo-launcher__acts">${pinButton(app)}<a class="evo-launcher__ext" tabindex="-1" href="${launcherText(hrefOf(app))}" target="_blank" rel="noopener noreferrer" aria-label="Open ${launcherText(app.name)} in a new tab" title="New tab (Ctrl+Enter)">${launcherGlyphs.ext}</a></span></div>`;
    const tile = app => `<div class="evo-launcher__tile${isCurrent(app) ? " is-current" : ""}" data-row="${launcherText(app.id)}">`
      + nav(app, "evo-launcher__tile-main", `${icon(app, 34)}<span class="evo-launcher__tile-name">${launcherText(app.name)}</span>${app.sub ? `<span class="evo-launcher__tile-sub">${launcherText(app.sub)}</span>` : ""}`)
      + (isCurrent(app) ? live : pinButton(app)) + "</div>";
    const label = (text, count) => `<h3 class="evo-launcher__label">${launcherText(text)} <span>${count}</span></h3>`;

    function matches(term) {
      const t = term.trim().toLowerCase();
      const score = app => {
        const name = app.name.toLowerCase();
        return name.startsWith(t) ? 0 : name.includes(t) ? 1 : (app.sub + " " + app.group + " " + app.id).toLowerCase().includes(t) ? 2 : 9;
      };
      return apps.map(app => [score(app), app]).filter(([s]) => s < 9).sort((a, b) => a[0] - b[0]).map(([, app]) => app);
    }

    function body() {
      if (query.trim()) {
        const hits = matches(query);
        return hits.length
          ? label(hits.length === 1 ? "1 match" : hits.length + " matches", "") + `<div class="evo-launcher__results">${hits.map(row).join("")}</div>`
          : `<div class="evo-launcher__empty"><p>No app matches <strong>“${launcherText(query.trim())}”</strong>.</p><button type="button" class="evo-key evo-key--sm evo-launcher__clear">Clear search</button></div>`;
      }
      const dock = pinned();
      /* Forced pins (Architecture Plan) always live in the dock and Home leaves only while docked; every other app (default "Evo" group included) gets a row. */
      const listed = apps.filter(app => !app.pinned && !(app.id === "evo-control-center" && isPinned(app.id)));
      const known = new Set(launcherColumns.flat());
      const extra = [...new Set(listed.map(app => app.group).filter(group => !known.has(group)))];
      const group = name => {
        const members = listed.filter(app => app.group === name);
        return members.length ? `<section class="evo-launcher__group">${label(name, members.length)}${members.map(row).join("")}</section>` : "";
      };
      return (dock.length ? `<section class="evo-launcher__dock">${label("Pinned", dock.length)}<div class="evo-launcher__tiles">${dock.map(tile).join("")}</div></section>` : "")
        + `<div class="evo-launcher__dir"><div class="evo-launcher__col">${launcherColumns[0].map(group).join("")}</div>`
        + `<div class="evo-launcher__col">${launcherColumns[1].concat(extra).map(group).join("")}</div></div>`;
    }

    function renderBody() {
      const scroller = panel.querySelector(".evo-launcher__body");
      if (!scroller) return;
      scroller.innerHTML = body();
      const hits = query.trim() ? matches(query).length : apps.length;
      const appCount = (n) => n === 1 ? "1 app" : n + " apps";
      panel.querySelector(".evo-launcher__count").textContent = query.trim() ? hits + " of " + apps.length : appCount(apps.length);
    }

    const homeHref = () => {
      const home = byId("evo-control-center");
      return explicitHome || (home ? hrefOf(home) : homeUrl);
    };

    /* Filter label and footer link follow the live catalog without replacing the input, so focus and the query survive setApps(). */
    function syncMeta() {
      const input = panel.querySelector(".evo-launcher__input");
      if (!input) return;
      const appCount = apps.length === 1 ? "1 app" : apps.length + " apps";
      input.placeholder = `Filter ${appCount}…`;
      input.setAttribute("aria-label", `Filter ${appCount}`);
      panel.querySelector(".evo-launcher__home")?.setAttribute("href", homeHref());
    }

    function render() {
      panel.innerHTML = `<div class="evo-launcher__grab" aria-hidden="true"></div>
        <div class="evo-launcher__head"><label class="evo-launcher__search">${launcherGlyphs.search}<input type="search" class="evo-launcher__input" autocomplete="off" spellcheck="false" aria-keyshortcuts="/"><kbd class="evo-launcher__kbd" aria-hidden="true">/</kbd></label><span class="evo-launcher__count" aria-live="polite"></span></div>
        <div class="evo-launcher__body"></div>
        <div class="evo-launcher__foot"><span class="evo-launcher__keys" aria-hidden="true"><kbd class="evo-launcher__kbd">↑</kbd><kbd class="evo-launcher__kbd">↓</kbd> Navigate<i></i><kbd class="evo-launcher__kbd">↵</kbd> Open<i></i><kbd class="evo-launcher__kbd">Ctrl ↵</kbd> New tab<i></i><kbd class="evo-launcher__kbd">P</kbd> Pin</span></div>`;
      panel.querySelector(".evo-launcher__input").value = query;
      syncMeta();
      renderBody();
    }

    /* Swap the catalog in place: the open panel keeps its input, query and focus. */
    function applyApps(next) {
      apps = next;
      setDynamicLauncherSource(host, next);
      pins = withForced(pins);
      if (!panel.querySelector(".evo-launcher__body")) return;
      syncMeta();
      renderBody();
      if (isOpen()) place();
    }

    function place() {
      if (!isOpen()) return;
      if (phone()) { panel.style.left = panel.style.top = panel.style.maxHeight = ""; return; }
      const rect = trigger.getBoundingClientRect();
      const bar = trigger.closest(".evo-topbar");
      const { clientWidth, clientHeight } = root;
      const below = Math.max(rect.bottom, bar && !bar.closest(".evo-card, .evo-surface, .studio-showcase") ? bar.getBoundingClientRect().bottom : 0) + 8;
      const spaceBelow = clientHeight - below, spaceAbove = rect.top - 8;
      panel.style.maxHeight = "none";
      const needed = panel.offsetHeight;
      const width = Math.min(panel.offsetWidth, clientWidth - 16);
      panel.style.left = Math.round(Math.max(8, Math.min(rect.left - 6, clientWidth - width - 8))) + "px";
      /* Flip above a trigger near the bottom edge; either way the cap keeps the whole panel 12px inside the viewport. */
      if (spaceBelow < needed && spaceAbove > spaceBelow) {
        const cap = Math.max(120, Math.floor(spaceAbove - 12));
        panel.style.maxHeight = cap + "px";
        panel.style.top = Math.round(Math.max(8, rect.top - 8 - Math.min(needed, cap))) + "px";
        panel.dataset.side = "top";
      } else {
        panel.style.maxHeight = Math.max(120, Math.floor(spaceBelow - 12)) + "px";
        panel.style.top = Math.round(below) + "px";
        panel.dataset.side = "bottom";
      }
    }

    const visibleNav = () => [...panel.querySelectorAll(".evo-launcher__body .evo-launcher__nav, .evo-launcher__home")].filter(node => node.getClientRects().length);
    /* Arrow keys move by geometry, so one rule serves the dock, both directory columns, results and the phone sheet. */
    function step(from, key) {
      const items = visibleNav();
      const a = from.getBoundingClientRect();
      const cx = a.left + a.width / 2, cy = a.top + a.height / 2;
      let best = null, bestScore = Infinity;
      for (const node of items) {
        if (node === from) continue;
        const r = node.getBoundingClientRect();
        const dx = r.left + r.width / 2 - cx, dy = r.top + r.height / 2 - cy;
        const ok = key === "ArrowDown" ? dy > 4 : key === "ArrowUp" ? dy < -4
          : key === "ArrowRight" ? dx > 4 && Math.abs(dy) < a.height : dx < -4 && Math.abs(dy) < a.height;
        if (!ok) continue;
        const scoreOf = key === "ArrowDown" || key === "ArrowUp" ? Math.abs(dy) + Math.abs(dx) * 2.2 : Math.abs(dx) + Math.abs(dy) * 3;
        if (scoreOf < bestScore) { bestScore = scoreOf; best = node; }
      }
      return best;
    }

    function togglePin(key) {
      if (!byId(key) || byId(key).pinned) return;
      pins = isPinned(key) ? pins.filter(pin => pin !== key) : [...pins, key];
      savePins();
      renderBody();
      /* Every launcher on the page (and, through "storage", every other tab) sharing this key re-renders from the same pins. */
      window.dispatchEvent(new CustomEvent("evo:launcher-pins", { detail: { storageKey, pins: pins.slice(), source: controller } }));
    }

    function syncPins(next) {
      if (!next) return;
      const merged = withForced(next);
      if (merged.join("\n") === pins.join("\n")) return;
      pins = merged.slice();
      renderBody();
    }

    const focusInput = () => panel.querySelector(".evo-launcher__input")?.focus({ preventScroll: true });
    const restoreFocus = selector => (panel.querySelector(selector) || panel.querySelector(".evo-launcher__body .evo-launcher__nav"))?.focus({ preventScroll: true });
    const close = () => { if (isOpen()) panel.hidePopover(); };

    panel.addEventListener("beforetoggle", event => {
      const opening = event.newState === "open";
      trigger.setAttribute("aria-expanded", String(opening));
      if (opening) { query = ""; render(); }
    }, { signal });
    panel.addEventListener("toggle", event => {
      if (event.newState !== "open") return;
      place();
      focusInput();
    }, { signal });
    window.addEventListener("resize", place, { signal });
    window.addEventListener("evo:launcher-pins", event => {
      if (event.detail?.storageKey === storageKey && event.detail.source !== controller) syncPins(readPins(event.detail.pins));
    }, { signal });
    window.addEventListener("storage", event => {
      if (event.key === storageKey) syncPins(readPins(event.newValue) ?? launcherDefaultPins.slice());
    }, { signal });
    window.addEventListener("scroll", event => { if (!panel.contains(event.target)) place(); }, { capture: true, passive: true, signal });
    panel.addEventListener("input", event => {
      if (!event.target.matches(".evo-launcher__input")) return;
      query = event.target.value;
      renderBody();
    }, { signal });
    panel.addEventListener("click", event => {
      const pin = event.target.closest("[data-pin]");
      if (pin) {
        event.preventDefault();
        const key = pin.getAttribute("data-pin");
        togglePin(key);
        restoreFocus(`[data-row="${CSS.escape(key)}"] [data-pin]`);
        return;
      }
      if (event.target.closest(".evo-launcher__clear")) {
        query = "";
        panel.querySelector(".evo-launcher__input").value = "";
        renderBody();
        focusInput();
        return;
      }
      if (event.target.closest(".evo-launcher__nav, .evo-launcher__ext")) queueMicrotask(close);
    }, { signal });
    panel.addEventListener("keydown", event => {
      const target = event.target;
      const input = target.matches(".evo-launcher__input");
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        if (query) {
          query = "";
          panel.querySelector(".evo-launcher__input").value = "";
          renderBody();
          focusInput();
        } else {
          close();
          trigger.focus({ preventScroll: true });
        }
        return;
      }
      if (input) {
        if (event.key === "ArrowDown") { event.preventDefault(); visibleNav()[0]?.focus(); }
        else if (event.key === "Enter") {
          const first = panel.querySelector(".evo-launcher__body .evo-launcher__nav");
          if (!first) return;
          event.preventDefault();
          if (event.ctrlKey || event.metaKey) { window.open(first.href, "_blank", "noopener,noreferrer"); close(); } else first.click();
        }
        return;
      }
      const link = target.closest(".evo-launcher__nav");
      if (link && ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(event.key)) {
        event.preventDefault();
        const next = step(link, event.key);
        if (next) next.focus({ preventScroll: false });
        else if (event.key === "ArrowUp") focusInput();
        return;
      }
      if (link && event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        window.open(link.href, "_blank", "noopener,noreferrer");
        close();
        return;
      }
      const key = link?.getAttribute("data-app");
      if (key && (event.key === "p" || event.key === "P") && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        togglePin(key);
        restoreFocus(`${link.classList.contains("evo-launcher__tile-main") && isPinned(key) ? ".evo-launcher__tile" : ".evo-launcher__row"}[data-row="${CSS.escape(key)}"] .evo-launcher__nav`);
        return;
      }
      if (event.key === "/" && !event.ctrlKey && !event.metaKey) { event.preventDefault(); focusInput(); }
    }, { signal });

    /* One generation counter: each load() and each accepted setApps() bumps it, so a slow older fetch can never overwrite a
       newer refresh() or setApps(). A cached catalog that is malformed or empty is a cache miss (dropped, then fetched);
       a non-2xx reply, a timeout or invalid JSON keeps the current catalog. */
    async function load(force = false) {
      if (!src) return apps;
      const seq = ++loadSeq;
      const stale = () => seq !== loadSeq || signal.aborted;
      const cacheKey = "evo.launcher.catalog.v3:" + src;
      const cache = (() => { try { return window.sessionStorage; } catch { return null; } })();
      let fresh = [];
      if (!force) {
        let raw = null;
        try { raw = cache?.getItem(cacheKey) ?? null; } catch { raw = null; }
        if (raw !== null) {
          try { fresh = launcherApps(JSON.parse(raw)); } catch { fresh = []; }
          if (!fresh.length) { try { cache?.removeItem(cacheKey); } catch { /* Nothing to drop. */ } }
        }
      }
      if (!fresh.length) {
        try {
          const response = await window.fetch(src, { signal: AbortSignal.any([signal, AbortSignal.timeout(4000)]) });
          if (stale() || !response.ok) return apps;
          fresh = launcherApps(await response.json());
        } catch { return apps; /* The current catalog stays when the file is missing, slow or invalid. */ }
        if (stale() || !fresh.length) return apps;
        try { cache?.setItem(cacheKey, JSON.stringify(fresh)); } catch { /* A full quota never discards a valid catalog. */ }
      }
      if (stale()) return apps;
      applyApps(fresh);
      return apps;
    }

    const controller = {
      open() { if (!isOpen() && !signal.aborted) panel.showPopover(); },
      close,
      toggle() { isOpen() ? close() : controller.open(); },
      refresh: () => load(true),
      setApps(list) {
        const next = launcherApps(list);
        if (!next.length || signal.aborted) return false;
        loadSeq++;
        applyApps(next);
        return true;
      },
      get apps() { return apps.map(app => ({ ...app })); },
      get pins() { return pins.slice(); },
      destroy() {
        if (signal.aborted) return;
        close();
        lifetime.abort();
        host.replaceChildren();
        host.classList.remove("evo-launcher");
        launchers.delete(host);
        launcherCurrents.delete(host);
        setDynamicLauncherSource(host, null);
        syncFavicon();
      }
    };
    // Registered before any favicon sync or evo:launcher-catalog event, so a listener calling mountLauncher(host) gets this controller.
    // Reserve the mount-order slot now so delayed fetches from earlier launchers never outrank newer launchers.
    launchers.set(host, controller);
    dynamicLauncherSources.set(host, null);
    // A launcher mounted after load names the page's app for the tab icon at once; a programmatic current is remembered.
    const programmatic = options.current == null ? "" : String(options.current).trim();
    if (programmatic) launcherCurrents.set(host, programmatic);
    if (fromOptions.length) setDynamicLauncherSource(host, fromOptions);
    if (loadSeq === 0 && !signal.aborted) load();
    if (!signal.aborted) syncFavicon();
    return controller;
  }

  function rgbOf(color) {
    if (typeof color !== "string") throw new TypeError("Expected an sRGB color");
    const text = color.trim();
    if (/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(text)) {
      const body = text.slice(1);
      return (body.length <= 4 ? [...body.slice(0, 3)].map(part => part.repeat(2)) : body.slice(0, 6).match(/../g))
        .map(part => parseInt(part, 16));
    }
    const match = /^(rgba?|color)\((.*)\)$/i.exec(text);
    const raw = match?.[2].split("/")[0].trim();
    const normalized = match?.[1].toLowerCase() === "color";
    if (!raw || (normalized && !/^srgb\s/i.test(raw))) throw new TypeError("Expected an sRGB color");
    const channels = raw.replace(/^srgb\s+/i, "").split(/[\s,]+/).slice(0, 3);
    if (channels.length !== 3 || channels.some(channel => !/^[+-]?(?:\d*\.?\d+)(?:e[+-]?\d+)?%?$/i.test(channel))) {
      throw new TypeError("Invalid sRGB channels");
    }
    return channels.map(channel => Math.max(0, Math.min(255,
      channel.endsWith("%") ? parseFloat(channel) * 255 / 100 : Number(channel) * (normalized ? 255 : 1))));
  }

  function lum(color) {
    const factors = [.2126, .7152, .0722];
    return rgbOf(color).reduce((total, channel, index) => {
      const srgb = channel / 255;
      return total + factors[index] * (srgb <= .04045 ? srgb / 12.92 : ((srgb + .055) / 1.055) ** 2.4);
    }, 0);
  }

  function contrast(a, b) {
    const x = lum(a);
    const y = lum(b);
    return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
  }

  function token(name, node = root) {
    const value = getComputedStyle(node).getPropertyValue("--" + name).trim();
    if (/^#|^rgba?\(|^color\(srgb /.test(value) || !window.CSS?.supports("color", value)) return value;
    const probe = document.createElement("span");
    probe.hidden = true;
    probe.style.color = "var(--" + name + ")";
    const srgb = "color-mix(in srgb, " + probe.style.color + ", transparent 0%)";
    if (window.CSS.supports("color", srgb)) probe.style.color = srgb;
    node.append(probe);
    const rendered = getComputedStyle(probe).color;
    probe.remove();
    return rendered;
  }

  function hex(color) {
    return "#" + rgbOf(color).map(value => Math.round(value).toString(16).padStart(2, "0")).join("").toUpperCase();
  }

  const focusable = 'a[href],button,input,select,textarea,summary,[tabindex],[contenteditable="true"]';
  const focusStops = node => [...node.querySelectorAll(focusable)].filter(item =>
    !item.matches(":disabled, [type=hidden]") && !item.closest("[inert]") && item.tabIndex >= 0 && item.getClientRects().length);
  const byId = id => typeof id === "string" && id ? document.getElementById(id.replace(/^#/, "")) : id;
  const dialogOrigins = new WeakMap();
  const drawerOrigins = new WeakMap();
  const openDrawers = new Set();
  const mobile = window.matchMedia?.("(max-width: 640px)");

  function dialogClosed(event) {
    const dialog = event.currentTarget;
    if (dialog.open) return;
    const origin = dialogOrigins.get(dialog);
    if (openDrawers.has(dialog)) syncDrawer(dialog, false);
    if (isPanel(dialog)) { cancelPanelClose(dialog); syncPanelOffset(); }
    if (origin?.isConnected && origin.getClientRects().length) origin.focus({ preventScroll: true });
    dialogOrigins.delete(dialog);
    dialog.removeEventListener("close", dialogClosed);
  }

  function trackDialog(dialog, trigger) {
    dialogOrigins.set(dialog, trigger);
    dialog.addEventListener("close", dialogClosed);
  }

  function openDialog(target, trigger = document.activeElement) {
    const dialog = byId(target);
    // v1.9.0: a drawer opened through openDialog still follows its side panel mode (dock, overlay or sheet).
    if (isPanel(dialog)) return openPanel(dialog, trigger);
    if (typeof dialog?.showModal !== "function" || !dialog.isConnected) return null;
    if (dialog.open) return dialog;
    trackDialog(dialog, trigger);
    dialog.showModal();
    if (!dialog.contains(document.activeElement)) (focusStops(dialog)[0] || dialog).focus();
    return dialog;
  }

  function closeDialog(target, value = "") {
    const dialog = byId(target);
    if (dialog?.open && typeof dialog.close === "function") dialog.close(value);
    return dialog;
  }

  /* ---------- v1.9.0 right side panel engine ----------
     .evo-sidepanel (any element, shown with [hidden]) and .evo-app__drawer (a <dialog> or an element) share one engine:
     dock above 1366px, a top-anchored slide-over at 641-1366px and a modal bottom sheet at 640px and below; data-mode forces
     dock or overlay. Widths come from data-size or a dragged --sp-w that is saved per app. Opening moves focus to the
     panel heading; closing plays the exit motion first and returns focus to the trigger. */
  const panelSizes = { sm: 360, md: 440, lg: 560 };
  const panelMin = 320;
  const wideScreen = window.matchMedia?.("(min-width: 1367px)");
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  const panelClosing = new WeakMap();
  const panelModal = new WeakMap();
  const panelMemo = new WeakMap();
  const panelScrolls = new WeakMap();
  const panelScrims = new WeakMap();
  const modalPanels = new Set();
  const panelOrigRole = new WeakMap();
  const inertedByPanels = new Set();
  const panelBound = new WeakSet();
  const isPanel = node => Boolean(node?.classList?.contains("evo-sidepanel") || node?.classList?.contains("evo-app__drawer"));
  const isDialogPanel = panel => typeof panel?.show === "function";
  const panelShown = panel => isDialogPanel(panel) ? Boolean(panel.open) : !panel.hidden;
  const viewportWidth = () => window.innerWidth || root.clientWidth || 1280;
  const panelMax = () => Math.min(760, Math.round(viewportWidth() * .6));
  const panelWideWidth = () => Math.min(760, Math.round(viewportWidth() * .48));
  const panelKey = panel => "evo.sidepanel:" + (panel.getAttribute("data-app") || root.getAttribute("data-evo-app") || "default");
  const clampPanel = width => Math.round(Math.max(panelMin, Math.min(panelMax(), width)));

  // Only a direct child of .evo-app__layout can dock; anywhere else the wide-screen mode is the slide-over.
  function panelMode(panel) {
    if (mobile?.matches) return "sheet";
    const forced = panel.getAttribute("data-mode");
    if (forced === "overlay" || !panel.parentElement?.classList?.contains("evo-app__layout")) return "overlay";
    return forced === "dock" || wideScreen?.matches ? "dock" : "overlay";
  }
  const panelSize = panel => panel.getAttribute("data-size") || (panel.classList.contains("evo-sidepanel") ? "md" : "sm");
  function panelWidth(panel) {
    const inline = parseFloat(panel.style?.getPropertyValue?.("--sp-w"));
    if (Number.isFinite(inline)) return inline;
    const size = panelSize(panel);
    return size === "wide" ? panelWideWidth() : panelSizes[size] ?? panelSizes.md;
  }
  function emitPanel(panel, open) {
    emit(panel, "evo:sidepanel", { open, mode: panelMode(panel), size: panelSize(panel), width: panelWidth(panel) });
  }

  // Toasts step left of the widest open non-modal panel so they never cover its actions.
  function syncPanelOffset() {
    let offset = 0;
    for (const panel of openDrawers) syncDockTop(panel);
    for (const panel of openDrawers) {
      if (!panel.isConnected || panelModal.get(panel) || panelClosing.has(panel)) continue;
      const width = panel.offsetWidth || panelWidth(panel);
      const layout = panel.parentElement?.getBoundingClientRect?.();
      const gutter = panelMode(panel) === "dock" && layout ? Math.max(0, root.clientWidth - layout.right) : 0;
      offset = Math.max(offset, Math.round(gutter + width + 12 - 16));
    }
    if (offset > 0) root.style.setProperty("--evo-panel-offset", offset + "px");
    else root.style.removeProperty?.("--evo-panel-offset");
  }

  /* v1.9.0: a docked panel sized only to the sticky line overhangs the fold while the page sits at the top, because the column
     starts below the app toolbar. Measure where the column starts at rest and publish it as --evo-dock-top, so the whole
     panel (head, stream and composer) fits the first screen and still pins at --evo-sticky-top while the page scrolls. */
  function syncDockTop(panel) {
    if (!panel?.style?.setProperty) return;
    if (!panel.isConnected || !panelShown(panel) || panelMode(panel) !== "dock" || typeof panel.getBoundingClientRect !== "function") {
      panel.style.removeProperty?.("--evo-dock-top");
      return;
    }
    const stickyTop = parseFloat(getComputedStyle(panel).top) || 0;
    const scrolled = window.scrollY || 0;
    const rest = scrolled === 0 ? panel.getBoundingClientRect().top : (panel.parentElement?.getBoundingClientRect?.().top ?? 0) + scrolled;
    const cap = Math.round((window.innerHeight || root.clientHeight || 800) / 2);
    const top = Math.min(cap, Math.max(stickyTop, Math.round(rest)));
    if (Number.isFinite(top)) panel.style.setProperty("--evo-dock-top", top + "px");
  }

  /* v1.9.0: an element side panel that is modal (the phone sheet, or an overlay with data-scrim) takes role="dialog" and
     aria-modal, and every background subtree outside the open modal panels and their scrims turns inert. One shared set tracks
     the nodes the panels made inert, so overlapping sheets never inert each other, closing one keeps the background inert while
     another is still modal, and a host's own inert regions stay as they were. A <dialog> panel gets the same from showModal(). */
  function releaseModalPanel(panel) {
    modalPanels.delete(panel);
    const role = panelOrigRole.get(panel);
    if (role == null) panel.removeAttribute("role"); else panel.setAttribute("role", role);
    panel.removeAttribute("aria-modal");
    panelOrigRole.delete(panel);
  }
  function syncModalInert() {
    for (const node of inertedByPanels) node.inert = false;
    inertedByPanels.clear();
    for (const panel of [...modalPanels]) if (!panel.isConnected) { releaseModalPanel(panel); panelScrim(panel, false); }
    if (!modalPanels.size || !document.body) return;
    const keep = new Set();
    for (const panel of modalPanels) {
      for (const start of [panel, panelScrims.get(panel)]) {
        for (let node = start; node && node !== document.body; node = node.parentElement) keep.add(node);
      }
    }
    for (const panel of modalPanels) {
      for (let node = panel; node && node !== document.body && node.parentElement; node = node.parentElement) {
        for (const sibling of node.parentElement.children) {
          if (keep.has(sibling) || sibling.inert || /^(SCRIPT|STYLE|TEMPLATE|LINK|META)$/.test(sibling.tagName)) continue;
          if (sibling.classList?.contains("evo-toast-region")) continue;
          sibling.inert = true;
          inertedByPanels.add(sibling);
        }
      }
    }
  }
  function panelInert(panel, on) {
    if (!on) {
      if (!modalPanels.has(panel)) return;
      releaseModalPanel(panel);
      syncModalInert();
      return;
    }
    if (modalPanels.has(panel) || isDialogPanel(panel) || !panel.isConnected || !document.body) return;
    panelOrigRole.set(panel, panel.getAttribute("role"));
    modalPanels.add(panel);
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    syncModalInert();
  }

  function syncDrawer(drawer, open, trigger = null) {
    if (open) {
      drawerOrigins.set(drawer, trigger);
      openDrawers.add(drawer);
    } else {
      openDrawers.delete(drawer);
      drawerOrigins.delete(drawer);
    }
    const id = drawer.id;
    if (!id || typeof document.querySelectorAll !== "function") return;
    for (const control of document.querySelectorAll("[data-evo-drawer-toggle], [data-evo-panel-toggle]")) {
      if (byId(control.dataset.evoDrawerToggle || control.dataset.evoPanelToggle) === drawer) control.setAttribute("aria-expanded", String(open));
    }
  }

  function panelScrim(panel, on) {
    const current = panelScrims.get(panel);
    if (!on) { current?.remove(); panelScrims.delete(panel); return; }
    if (current?.isConnected || typeof document.createElement !== "function") return;
    const scrim = document.createElement("div");
    scrim.className = "evo-sidepanel__scrim";
    scrim.setAttribute("aria-hidden", "true");
    scrim.addEventListener("click", () => closePanel(panel));
    panel.before(scrim);
    panelScrims.set(panel, scrim);
  }

  // A dialog's own focusing steps scroll its first control into view before the heading takes focus; keep the page still.
  function showPanelDialog(panel, modal) {
    const x = window.scrollX || 0, y = window.scrollY || 0;
    modal ? panel.showModal() : panel.show();
    if ((window.scrollX || 0) !== x || (window.scrollY || 0) !== y) window.scrollTo?.(x, y);
  }

  function focusPanel(panel) {
    const heading = panel.querySelector(".evo-sidepanel__title, .evo-drawer__head :is(h1, h2, h3), :is(h1, h2, h3)");
    if (heading) {
      if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    } else (focusStops(panel)[0] || panel).focus?.({ preventScroll: true });
  }

  function restorePanelWidth(panel) {
    const saved = Number(appearanceStorage(panelKey(panel)));
    if (saved >= panelMin && saved <= 760 && panel.getAttribute("data-size") !== "wide") panel.style.setProperty("--sp-w", clampPanel(saved) + "px");
  }

  function cancelPanelClose(panel) {
    const closing = panelClosing.get(panel);
    if (!closing) return;
    clearTimeout(closing.timer);
    panel.removeEventListener("transitionend", closing.end);
    panel.classList.remove("is-closing");
    panelClosing.delete(panel);
  }

  function bindPanel(panel) {
    if (panelBound.has(panel)) return;
    panelBound.add(panel);
    // A modal sheet's native Escape plays the exit motion instead of vanishing in one frame.
    if (isDialogPanel(panel)) panel.addEventListener("cancel", event => { event.preventDefault(); closePanel(panel); });
    panel.addEventListener("transitionend", event => { if (event.target === panel && openDrawers.has(panel)) syncPanelOffset(); });
  }

  function openPanel(target, trigger = document.activeElement) {
    const panel = byId(target);
    if (!isPanel(panel) || !panel.isConnected) return null;
    bindPanel(panel);
    const wasShown = panelShown(panel) && !panelClosing.has(panel);
    cancelPanelClose(panel);
    if (wasShown && openDrawers.has(panel)) return panel;
    syncToastBars();
    syncDrawer(panel, true, trigger);
    restorePanelWidth(panel);
    const mode = panelMode(panel);
    // v1.18.0 r2: only the scroll-locked phone sheet (incl. the full sheet) saves and restores page scroll. A desktop dock or
    // slide-over leaves the page live, so its close must keep wherever the reader scrolled to (v1.17.0 behaviour).
    if (mode === "sheet") { if (!panelScrolls.has(panel)) panelScrolls.set(panel, { x: window.scrollX || 0, y: window.scrollY || 0 }); }
    else panelScrolls.delete(panel);
    const modal = mode === "sheet" || (mode === "overlay" && panel.hasAttribute("data-scrim"));
    panelModal.set(panel, modal);
    if (isDialogPanel(panel)) {
      if (panel.open && panel.matches?.(":modal") !== modal) panel.close();
      if (!panel.open) {
        if (modal) dialogOrigins.set(panel, trigger); else dialogOrigins.delete(panel);
        panel.addEventListener("close", dialogClosed);
        showPanelDialog(panel, modal);
      }
    } else {
      panel.hidden = false;
      panelScrim(panel, modal);
      panelInert(panel, modal);
    }
    focusPanel(panel);
    syncPanelOffset();
    emitPanel(panel, true);
    return panel;
  }

  function closePanel(target, restore = true) {
    const panel = byId(target);
    if (!isPanel(panel)) return null;
    const origin = drawerOrigins.get(panel);
    const savedScroll = panelScrolls.get(panel);
    const shown = panelShown(panel);
    const wasOpen = openDrawers.has(panel);
    const restoreScroll = () => {
      if (!savedScroll || typeof window.scrollTo !== "function") return;
      if ((window.scrollX || 0) !== savedScroll.x || (window.scrollY || 0) !== savedScroll.y) window.scrollTo(savedScroll.x, savedScroll.y);
    };
    syncDrawer(panel, false);
    panelScrim(panel, false);
    panelInert(panel, false);
    panelScrolls.delete(panel);
    if (shown && !panelClosing.has(panel)) {
      const finish = () => {
        cancelPanelClose(panel);
        if (isDialogPanel(panel)) closeDialog(panel);
        else panel.hidden = true;
        syncPanelOffset();
        restoreScroll();
      };
      const end = event => { if (event.target === panel) finish(); };
      panel.classList.add("is-closing");
      panel.addEventListener("transitionend", end);
      panelClosing.set(panel, { end, timer: setTimeout(finish, reducedMotion?.matches ? 140 : 240) });
    }
    syncPanelOffset();
    restoreScroll();
    const inside = panel.contains?.(document.activeElement);
    if (restore && origin?.isConnected && (inside || document.activeElement === document.body || !document.activeElement)) origin.focus({ preventScroll: true });
    restoreScroll();
    if (wasOpen) emitPanel(panel, false);
    return panel;
  }

  function showDrawer(drawer, trigger) { return openPanel(drawer, trigger); }
  function hideDrawer(drawer, restore = true) { return closePanel(drawer, restore); }

  function togglePanel(target, trigger = document.activeElement) {
    const panel = byId(target);
    if (!isPanel(panel)) return null;
    return openDrawers.has(panel) && panelShown(panel) && !panelClosing.has(panel) ? closePanel(panel, false) : openPanel(panel, trigger);
  }

  function setPanelWidth(panel, width, persist = true) {
    const value = clampPanel(width);
    if (panel.getAttribute("data-size") === "wide") panelWide(panel, false, false);
    panel.style.setProperty("--sp-w", value + "px");
    if (persist) appearanceStorage(panelKey(panel), String(value));
    for (const grip of panel.querySelectorAll?.(".evo-sidepanel__grip") || []) {
      grip.setAttribute("aria-valuenow", String(value));
      grip.setAttribute("aria-valuemax", String(panelMax()));
    }
    syncPanelOffset();
    return value;
  }

  function panelWide(target, on, announce = true) {
    const panel = byId(target);
    if (!isPanel(panel)) return false;
    const wide = panel.getAttribute("data-size") === "wide";
    const next = typeof on === "boolean" ? on : !wide;
    if (next && !wide) {
      panelMemo.set(panel, { size: panel.getAttribute("data-size"), width: panel.style.getPropertyValue("--sp-w") });
      panel.setAttribute("data-size", "wide");
      panel.style.removeProperty?.("--sp-w");
    } else if (!next && wide) {
      const memo = panelMemo.get(panel) || {};
      if (memo.size) panel.setAttribute("data-size", memo.size); else panel.removeAttribute("data-size");
      if (memo.width) panel.style.setProperty("--sp-w", memo.width);
      panelMemo.delete(panel);
    }
    const toggles = [...(panel.querySelectorAll?.("[data-evo-panel-wide]") || [])];
    if (panel.id && typeof document.querySelectorAll === "function") {
      for (const control of document.querySelectorAll('[data-evo-panel-wide="' + panel.id + '"]')) if (!toggles.includes(control)) toggles.push(control);
    }
    for (const control of toggles) control.setAttribute("aria-pressed", String(next));
    syncPanelOffset();
    if (announce && openDrawers.has(panel)) emitPanel(panel, true);
    return next;
  }

  function sidepanel(target) {
    const panel = byId(target);
    if (!isPanel(panel)) return null;
    return {
      element: panel,
      open: trigger => Boolean(openPanel(panel, trigger)),
      close: () => Boolean(closePanel(panel)),
      toggle: trigger => Boolean(togglePanel(panel, trigger)),
      isOpen: () => openDrawers.has(panel) && panelShown(panel),
      mode: () => panelMode(panel),
      size(value) {
        if (value === undefined) return panelSize(panel);
        if (Number.isFinite(value)) return setPanelWidth(panel, value);
        if (value !== "wide" && !Object.hasOwn(panelSizes, value)) return false;
        if (value === "wide") return panelWide(panel, true);
        panelWide(panel, false, false);
        panel.setAttribute("data-size", value);
        panel.style.removeProperty?.("--sp-w");
        appearanceStorage(panelKey(panel), null);
        syncPanelOffset();
        if (openDrawers.has(panel)) emitPanel(panel, true);
        return value;
      },
      wide: on => panelWide(panel, on),
      sheet(value) {
        if (value === undefined) return panel.getAttribute("data-sheet") === "full" || panel.classList.contains("evo-sidepanel--full-sheet") ? "full" : "default";
        if (value === "full") panel.setAttribute("data-sheet", "full");
        else { panel.removeAttribute("data-sheet"); panel.classList.remove("evo-sidepanel--full-sheet"); }
        syncToastBars();
        return panel.getAttribute("data-sheet") === "full" ? "full" : "default";
      },
      width: () => panelWidth(panel)
    };
  }

  function wireGrip(grip) {
    const panel = grip.closest(".evo-sidepanel, .evo-app__drawer");
    if (!panel) return;
    grip.setAttribute("role", "separator");
    grip.setAttribute("aria-orientation", "vertical");
    if (!grip.hasAttribute("tabindex")) grip.tabIndex = 0;
    if (!grip.hasAttribute("aria-label")) grip.setAttribute("aria-label", "Resize panel");
    if (panel.id) grip.setAttribute("aria-controls", panel.id);
    grip.setAttribute("aria-valuemin", String(panelMin));
    grip.setAttribute("aria-valuemax", String(panelMax()));
    grip.setAttribute("aria-valuenow", String(Math.round(panelWidth(panel))));
  }

  function gripKey(grip, event) {
    const panel = grip.closest(".evo-sidepanel, .evo-app__drawer");
    if (!panel) return false;
    const step = event.shiftKey ? 64 : 16;
    const width = panel.offsetWidth || panelWidth(panel);
    const next = { ArrowLeft: width + step, ArrowRight: width - step, Home: panelSizes.sm, End: panelWideWidth() }[event.key];
    if (next === undefined) return false;
    event.preventDefault();
    setPanelWidth(panel, next);
    if (openDrawers.has(panel)) emitPanel(panel, true);
    return true;
  }

  function gripPointer(event) {
    const grip = event.target.closest?.(".evo-sidepanel__grip");
    const panel = grip?.closest(".evo-sidepanel, .evo-app__drawer");
    if (!panel || event.button !== 0 || !event.isPrimary) return;
    event.preventDefault();
    grip.focus({ preventScroll: true });
    grip.setPointerCapture?.(event.pointerId);
    const startX = event.clientX;
    const startWidth = panel.offsetWidth || panelWidth(panel);
    panel.classList.add("is-resizing");
    const move = point => setPanelWidth(panel, startWidth + (startX - point.clientX), false);
    const done = () => {
      grip.removeEventListener("pointermove", move);
      panel.classList.remove("is-resizing");
      setPanelWidth(panel, panel.offsetWidth || panelWidth(panel));
      if (openDrawers.has(panel)) emitPanel(panel, true);
    };
    grip.addEventListener("pointermove", move);
    grip.addEventListener("lostpointercapture", done, { once: true });
  }

  function gripReset(event) {
    const grip = event.target.closest?.(".evo-sidepanel__grip");
    const panel = grip?.closest(".evo-sidepanel, .evo-app__drawer");
    if (!panel) return;
    panelWide(panel, false, false);
    panel.style.removeProperty?.("--sp-w");
    appearanceStorage(panelKey(panel), null);
    wireGrip(grip);
    syncPanelOffset();
    if (openDrawers.has(panel)) emitPanel(panel, true);
  }

  // Crossing a breakpoint re-seats an open panel in its new mode, swapping modal and non-modal as needed.
  function remodePanels() {
    for (const panel of [...openDrawers]) {
      if (!panel.isConnected) { panelInert(panel, false); panelScrim(panel, false); syncDrawer(panel, false); continue; }
      const mode = panelMode(panel);
      const modal = mode === "sheet" || (mode === "overlay" && panel.hasAttribute("data-scrim"));
      if (modal === panelModal.get(panel)) continue;
      const origin = drawerOrigins.get(panel);
      panelModal.set(panel, modal);
      if (isDialogPanel(panel)) {
        dialogOrigins.delete(panel);
        panel.close();
        if (modal) dialogOrigins.set(panel, origin);
        panel.addEventListener("close", dialogClosed);
        showPanelDialog(panel, modal);
        syncDrawer(panel, true, origin);
      } else { panelInert(panel, false); panelScrim(panel, modal); panelInert(panel, modal); }
    }
    syncPanelOffset();
  }

  /* v1.9.0: viewport-aware placement shared by the combobox, the DropdownMenu and the disclosure popover. */
  function placeBelow(anchor, need, gap = 4) {
    const rect = anchor.getBoundingClientRect?.();
    const height = window.visualViewport?.height || root.clientHeight;
    if (!rect || !Number.isFinite(rect.bottom) || !Number.isFinite(height)) return null;
    const below = height - rect.bottom - gap - 8;
    const above = rect.top - gap - 8;
    const flip = below < need && above > below;
    return { flip, space: Math.max(0, flip ? above : below) };
  }

  const openCombos = new Set();
  function comboPlace(box) {
    const field = box.querySelector(".evo-combobox__field") || box;
    const shown = [box.querySelector(".evo-combobox__list"), box.querySelector(".evo-combobox__empty")].filter(node => node && !node.hidden);
    if (!shown.length) { openCombos.delete(box); box.classList.remove("evo-combobox--above"); return; }
    openCombos.add(box);
    const need = Math.min(240, Math.max(...shown.map(node => node.scrollHeight || 0)));
    const place = placeBelow(field, need);
    if (!place) return;
    box.classList.toggle("evo-combobox--above", place.flip);
    for (const node of shown) node.style.maxHeight = Math.min(240, place.space) + "px";
  }

  function popoverPlace(details) {
    const summary = details.querySelector(":scope > summary");
    const panel = details.querySelector(":scope > .evo-popover__panel");
    details.classList.remove("evo-popover--above", "evo-popover--end");
    if (!summary || !panel || !details.open) return;
    const place = placeBelow(summary, panel.offsetHeight, 6);
    if (place?.flip) details.classList.add("evo-popover--above");
    if (panel.getBoundingClientRect().right > root.clientWidth - 8) details.classList.add("evo-popover--end");
  }

  // v1.9.0: a horizontal scroller marks its overflow and its far end, so CSS can fade the edge on a phone.
  function syncScrollX(node) {
    const max = node.scrollWidth - node.clientWidth;
    node.classList.toggle("is-overflowing", max > 1);
    node.classList.toggle("is-scroll-end", max > 1 && node.scrollLeft >= max - 1);
  }

  function tabs(list) {
    return [...list.querySelectorAll(".evo-tab[data-evo-panel]")].filter(tab => tab.closest('[role="tablist"]') === list);
  }

  function selectTab(list, selected, focus = false, announce = false) {
    const group = tabs(list);
    if (!group.includes(selected) || selected.matches(":disabled,[aria-disabled=true]")) return;
    for (const tab of group) {
      const active = tab === selected;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      const panel = byId(tab.dataset.evoPanel);
      if (panel) {
        tab.setAttribute("aria-controls", panel.id);
        panel.setAttribute("role", "tabpanel");
        if (tab.id) panel.setAttribute("aria-labelledby", tab.id);
        panel.hidden = !active;
      }
    }
    if (focus) selected.focus();
    if (announce) emit(selected, "evo:tab", { panel: selected.dataset.evoPanel });
    if (announce) syncToastBars();
  }

  let activeMenu;
  function menuParts(menu) {
    const trigger = menu.querySelector("[data-evo-menu-toggle]");
    const panel = byId(trigger?.getAttribute("aria-controls")) || menu.querySelector('[role="menu"]');
    return { trigger, panel };
  }

  function hideMenu(restore = false) {
    if (!activeMenu) return;
    const { trigger, panel } = menuParts(activeMenu);
    if (panel) {
      panel.hidden = true;
      panel.style.transform = "";
      panel.style.maxHeight = "";
      panel.classList.remove("evo-menu--above");
    }
    trigger?.setAttribute("aria-expanded", "false");
    if (restore) trigger?.focus();
    activeMenu = null;
  }

  function menuItems(panel) {
    return [...panel.querySelectorAll('[role^="menuitem"]')].filter(item =>
      !item.matches(":disabled,[aria-disabled=true]") && item.getClientRects().length);
  }

  function showMenu(menu, last = false) {
    const { trigger, panel } = menuParts(menu);
    if (!trigger || !panel) return;
    hideMenu();
    activeMenu = menu;
    panel.hidden = false;
    panel.style.transform = "";
    // v1.8.0: menus open left-aligned under the trigger and flip to the end edge only when they would clip the viewport.
    if (!panel.dataset.evoMenuAlign) panel.dataset.evoMenuAlign = panel.classList.contains("evo-menu--end") ? "end" : "auto";
    if (panel.dataset.evoMenuAlign === "auto") {
      panel.classList.remove("evo-menu--end");
      if (panel.getBoundingClientRect().right > root.clientWidth - 8) panel.classList.add("evo-menu--end");
    }
    // Either alignment can still cross an edge on a narrow or scrolled viewport: clamp into [8, width - 8], left edge first.
    const rect = panel.getBoundingClientRect();
    const edge = root.clientWidth - 8;
    const shift = rect.left < 8 ? 8 - rect.left : rect.right > edge ? Math.max(edge - rect.right, 8 - rect.left) : 0;
    panel.style.transform = shift ? "translateX(" + Math.round(shift) + "px)" : "";
    // v1.9.0: flip above the trigger when the space below is short, and cap the height to the room on the chosen side.
    panel.classList.remove("evo-menu--above");
    panel.style.maxHeight = "";
    const place = placeBelow(trigger, panel.scrollHeight || panel.getBoundingClientRect().height || 0);
    if (place) {
      if (place.flip) panel.classList.add("evo-menu--above");
      panel.style.maxHeight = place.space + "px";
    }
    trigger.setAttribute("aria-expanded", "true");
    const available = menuItems(panel);
    (last ? available.at(-1) : available[0])?.focus({ preventScroll: true });
  }

  /* v1.9.1 toast system. Placement and surface follow data-toast-position / data-toast-style on <html> unless the call passes
     its own; negative toasts are sticky unless given a duration; hovering or focusing a toast pauses its real countdown. */
  const toastSvg = body => '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + "</svg>";
  const toastIcons = {
    positive: toastSvg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    info: toastSvg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.6v.1"/>'),
    caution: toastSvg('<path d="M10.3 4.2L2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4"/><path d="M12 17v.1"/>'),
    negative: toastSvg('<circle cx="12" cy="12" r="9"/><path d="M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6"/>')
  };
  const toastClose = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M7 7l10 10M17 7L7 17"/></svg>';
  /* Every runtime toast lives in one insertion-ordered global list, so dedup and the cap (three on desktop, two on a phone) hold
     across every spot, even when calls mix position overrides. "auto" (or no position) resolves to a concrete spot: the page
     default from <html>, else bottom-center at 640px and below and top-center above. An auto toast and an explicit toast in the
     same spot therefore share one region and never overlap, and auto toasts re-home when the breakpoint or page default changes. */
  const toastConcrete = toastPositions.filter(position => position !== "auto");
  const activeToasts = [];
  const pendingToasts = new Map();
  function toastSlot(requested) {
    if (toastConcrete.includes(requested)) return requested;
    const page = root.getAttribute("data-toast-position");
    if (toastConcrete.includes(page)) return page;
    return mobile?.matches ? "bottom-center" : "top-center";
  }
  function toastRegion(slot, override = false) {
    let region = document.querySelector('.evo-toast-region[data-evo-toast-runtime][data-toast-position="' + slot + '"]');
    if (!region) {
      region = document.createElement("div");
      region.className = "evo-toast-region evo";
      region.setAttribute("data-toast-position", slot);
      region.setAttribute("data-evo-toast-runtime", "");
      if (override) region.setAttribute("data-evo-toast-override", "");
      region.setAttribute("aria-live", "polite");
      region.setAttribute("aria-relevant", "additions text");
      document.body.append(region);
    } else if (!override) region.removeAttribute("data-evo-toast-override");
    return region;
  }
  // An override region the runtime made for one call goes away once it holds no toast and no insertion is still queued for it.
  function pruneToastRegions() {
    if (typeof document.querySelectorAll !== "function") return;
    for (const region of document.querySelectorAll(".evo-toast-region[data-evo-toast-override]")) {
      if (!region.querySelector(".evo-toast") && !pendingToasts.get(region)) region.remove();
    }
  }
  /* Top bars (.evo-topbar, .studio-bar, [data-evo-topbar] and the shared top bar host) and the phone dock are watched with
     ResizeObserver, a style/class/hidden MutationObserver and window resize, and measured again right before each toast,
     so a bar that grows or a dock hidden by visibility moves the stack at once. */
  const toastBarResize = window.ResizeObserver ? new window.ResizeObserver(() => syncToastBars()) : null;
  const toastBarMutate = window.MutationObserver ? new window.MutationObserver(() => syncToastBars()) : null;
  const watchedToastBars = new WeakSet();
  function watchToastBar(node) {
    if (watchedToastBars.has(node)) return;
    watchedToastBars.add(node);
    toastBarResize?.observe(node);
    toastBarMutate?.observe(node, { attributes: true, attributeFilter: ["style", "class", "hidden", "aria-hidden"] });
  }
  function shownBox(node, allowPanelInert = false) {
    if (!node?.isConnected || node.hidden || node.closest?.("[hidden]") || !node.getClientRects?.().length) return null;
    const inertAncestor = node.closest?.("[inert]");
    if (inertAncestor && !(allowPanelInert && inertedByPanels.has(inertAncestor))) return null;
    if (typeof node.checkVisibility === "function" && !node.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return null;
    const style = getComputedStyle(node);
    if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") return null;
    const box = node.getBoundingClientRect();
    return box.height > 0 ? box : null;
  }
  // v1.17.0: measure visible sticky/fixed page top bars (including two-row phone bars) and publish --evo-topbar-h
  // alongside --evo-toast-auto-top so .evo-topbar + .evo-app subtracts the real bar height and side panels start cleanly below it.
  let topbarHManaged = false;
  function syncToastTop() {
    if (typeof document.querySelectorAll !== "function") return;
    const host = topbarHost();
    const bars = new Set([host, ...document.querySelectorAll(".evo-topbar, .studio-bar, [data-evo-topbar]")].filter(Boolean));
    let bottom = 0, sawPageBar = false;
    for (const bar of bars) {
      if (bar !== host && bar.closest?.(".evo-card, .evo-surface, .evo-raised, .evo-overlay, .studio-showcase, .evo-toast-region")) continue;
      if (bar !== host && host?.contains?.(bar)) continue;
      sawPageBar = true;
      watchToastBar(bar);
      const box = shownBox(bar, true);
      if (!box) continue;
      const position = getComputedStyle(bar).position;
      if (bar !== host && position !== "fixed" && position !== "sticky") continue;
      bottom = Math.max(bottom, Math.round(box.bottom));
    }
    if (bottom > 0) root.style?.setProperty?.("--evo-toast-auto-top", bottom + "px");
    else root.style.removeProperty?.("--evo-toast-auto-top");
    if (sawPageBar || topbarHManaged) {
      topbarHManaged = true;
      root.style?.setProperty?.("--evo-topbar-h", bottom + "px");
    }
  }
  // The phone dock (.evo-app__dock / .evo-dock) is measured into --evo-dock-h so bottom toasts sit above it, never on it.
  function syncDockHeight() {
    if (typeof document.querySelectorAll !== "function") return;
    let height = 0;
    for (const dock of document.querySelectorAll(".evo-app__dock, .evo-dock")) {
      watchToastBar(dock);
      if (!mobile?.matches) continue;
      const box = shownBox(dock, true);
      if (!box) continue;
      const style = getComputedStyle(dock);
      const lift = style.position === "fixed" || style.position === "sticky" ? parseFloat(style.bottom) || 0 : 0;
      height = Math.max(height, Math.ceil(box.height + lift));
    }
    root.style?.setProperty?.("--evo-dock-h", height + "px");
  }
  function syncToastBars() {
    syncToastTop();
    syncDockHeight();
  }
  function toast({ title, description, tone = "info", duration, action, position, style } = {}) {
    syncToastBars();
    // An explicit spot pins the toast; "auto" or none follows the page default and the breakpoint.
    const pinned = toastConcrete.includes(position) ? position : null;
    // Register the live region before adding its first announcement (the card is appended on the next tick).
    const region = toastRegion(toastSlot(pinned), Boolean(pinned));
    pendingToasts.set(region, (pendingToasts.get(region) || 0) + 1);
    tone = ["info", "positive", "caution", "negative"].includes(tone) ? tone : "info";
    // Errors stay until dismissed unless the caller sets a duration; everything else leaves after six seconds.
    const ms = duration === undefined ? (tone === "negative" ? 0 : 6000) : Number.isFinite(duration) ? Math.max(0, duration) : 6000;
    // v1.9.0: an identical toast replaces the earlier one instead of stacking a second copy (checked at append time,
    // so a burst of identical calls in one tick still collapses to one card).
    const toastKey = String(title ?? "Notification") + "\u0000" + String(description ?? "");
    const card = document.createElement("div");
    card.className = "evo-toast";
    card.dataset.tone = tone;
    card.setAttribute("role", tone === "negative" ? "alert" : "status");
    if (toastStyles.includes(style)) card.setAttribute("data-toast-style", style);
    const glyph = document.createElement("span");
    glyph.className = "evo-toast__icon";
    glyph.innerHTML = toastIcons[tone];
    const message = document.createElement("div");
    message.className = "evo-toast__msg";
    const heading = document.createElement("strong");
    heading.className = "evo-toast__title";
    heading.textContent = title ?? "Notification";
    message.append(heading);
    if (description) {
      const detail = document.createElement("p");
      detail.className = "evo-toast__desc";
      detail.textContent = description;
      message.append(detail);
    }
    card.append(glyph, message);
    const origin = document.activeElement;
    let timer = null, exitTimer = null, remaining = ms, startedAt = 0, hovered = false, focused = false, gone = false, inserted = false;
    const entry = { card, key: toastKey, pinned, leaving: false };
    const finish = () => {
      const at = activeToasts.indexOf(entry);
      if (at >= 0) activeToasts.splice(at, 1);
      pruneToastRegions();
    };
    // instant (dedup, cap eviction, or a card already leaving) cancels both timers and drops the card from the DOM now,
    // so reissuing the same toast during its exit never leaves two copies in the stack.
    const remove = (instant = false) => {
      if (gone && !instant) return;
      const first = !gone;
      gone = true;
      clearTimeout(timer);
      timer = null;
      if (first && card.contains(document.activeElement) && origin?.isConnected) origin.focus();
      if (instant || !card.isConnected) {
        clearTimeout(exitTimer);
        exitTimer = null;
        card.remove();
        finish();
        return;
      }
      if (exitTimer) return;
      entry.leaving = true;
      card.classList.add("is-leaving");
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      exitTimer = setTimeout(() => { exitTimer = null; card.remove(); finish(); }, reduced ? 120 : 140);
    };
    entry.remove = remove;
    // How far the countdown has run, so a re-homed card restarts its hairline where the real clock is.
    entry.elapsed = () => ms > 0 ? ms - (timer ? Math.max(0, remaining - (Date.now() - startedAt)) : remaining) : 0;
    if (action && typeof action === "object" && action.label) {
      const act = document.createElement("button");
      act.type = "button";
      act.className = "evo-toast__action";
      act.textContent = String(action.label);
      act.title = String(action.label);
      act.addEventListener("click", event => {
        if (gone) return;
        try { action.onClick?.(event); } catch (error) { console.warn?.("Evo.toast action failed", error); }
        if (action.dismiss !== false) remove();
      });
      card.append(act);
    }
    const dismiss = document.createElement("button");
    dismiss.type = "button";
    dismiss.className = "evo-toast__close";
    dismiss.setAttribute("aria-label", "Dismiss notification");
    dismiss.innerHTML = toastClose;
    dismiss.addEventListener("click", () => remove(), { once: true });
    card.append(dismiss);
    if (ms > 0) {
      const bar = document.createElement("span");
      bar.className = "evo-toast__bar";
      bar.setAttribute("aria-hidden", "true");
      card.style.setProperty("--toast-duration", ms + "ms");
      card.append(bar);
    }
    // A real countdown: hover or focus stops the clock (and the hairline), leaving resumes it with the time that was left.
    const run = () => {
      if (gone || ms <= 0 || timer) return;
      if (remaining <= 0) { remove(); return; }
      startedAt = Date.now();
      card.classList.remove("is-paused");
      timer = setTimeout(() => { timer = null; remaining = 0; remove(); }, remaining);
    };
    const pause = () => {
      if (gone || ms <= 0) return;
      card.classList.add("is-paused");
      if (!timer) return;
      clearTimeout(timer);
      timer = null;
      remaining = Math.max(0, remaining - (Date.now() - startedAt));
    };
    card.addEventListener("pointerenter", () => { hovered = true; pause(); });
    card.addEventListener("pointerleave", () => { hovered = false; if (!focused) run(); });
    card.addEventListener("focusin", () => { focused = true; pause(); });
    card.addEventListener("focusout", event => {
      if (card.contains(event.relatedTarget)) return;
      focused = false;
      if (!hovered) run();
    });
    // The pending count is released only after the card is in place, so a prune run by dedup or eviction never drops this region.
    const settle = () => {
      const left = (pendingToasts.get(region) || 1) - 1;
      if (left > 0) pendingToasts.set(region, left); else pendingToasts.delete(region);
      pruneToastRegions();
    };
    setTimeout(() => {
      if (gone || inserted) { settle(); return; }
      inserted = true;
      syncToastBars();
      dropStaleToasts();
      for (const old of [...activeToasts]) if (old.key === toastKey) old.remove(true);
      // Auto toasts resolve again here, so a breakpoint crossed in the same tick still lands them in the shared stack.
      const target = pinned ? (region.isConnected ? region : toastRegion(pinned, true)) : toastRegion(toastSlot(null));
      target.append(card);
      activeToasts.push(entry);
      trimToasts(entry);
      settle();
      run();
    }, 0);
    return card;
  }
  // A card removed from the DOM by the host (not through the runtime) leaves the list, so it never counts toward the cap.
  function dropStaleToasts() {
    for (const entry of [...activeToasts]) if (!entry.card.isConnected) entry.remove(true);
  }
  // Two toasts on a phone, three on wider screens, counted across every spot; the oldest go first, skipping the newest card
  // and one that holds focus. This also runs when the viewport crosses 640px, so shrinking never leaves three on a phone.
  function trimToasts(keep = null) {
    dropStaleToasts();
    const cap = mobile?.matches ? 2 : 3;
    const order = [...activeToasts.filter(entry => entry.leaving), ...activeToasts.filter(entry => !entry.leaving)];
    for (const entry of order) {
      if (activeToasts.length <= cap) break;
      if (entry === keep || (!entry.leaving && entry.card.contains(document.activeElement))) continue;
      entry.remove(true);
    }
  }
  // Auto toasts follow the page default and the breakpoint: move each one whose spot changed, keeping the global order
  // and restarting its hairline from the real time already spent.
  function rehomeToasts() {
    dropStaleToasts();
    for (const entry of activeToasts) {
      if (entry.pinned || entry.leaving) continue;
      const target = toastRegion(toastSlot(null));
      if (entry.card.parentElement === target) continue;
      entry.card.style.setProperty("--toast-delay", -Math.round(entry.elapsed()) + "ms");
      const next = activeToasts.slice(activeToasts.indexOf(entry) + 1).find(other => other.card.parentElement === target);
      target.insertBefore(entry.card, next ? next.card : null);
    }
    trimToasts();
    pruneToastRegions();
  }
  if (window.MutationObserver && root?.nodeType === 1) {
    new window.MutationObserver(() => { if (activeToasts.length) rehomeToasts(); }).observe(root, { attributes: true, attributeFilter: ["data-toast-position"] });
  }

  /* v1.7.0 machined upload: removable .evo-tag chips for the chosen files, no raw browser file chrome. */
  function renderDropzone(zone) {
    const input = zone.querySelector('input[type="file"]');
    if (!input) return;
    let list = zone.querySelector(".evo-dropzone__files");
    if (!list && !input.files?.length) return;
    if (!list) {
      list = document.createElement("ul");
      list.className = "evo-dropzone__files";
      list.setAttribute("aria-label", "Selected files");
      zone.append(list);
    }
    list.replaceChildren(...[...input.files].map((file, index) => {
      const item = document.createElement("li");
      const tag = document.createElement("span");
      const name = document.createElement("span");
      const remove = document.createElement("button");
      tag.className = "evo-tag";
      name.className = "evo-tag__label";
      name.textContent = file.name;
      remove.type = "button";
      remove.className = "evo-tag__remove";
      remove.dataset.evoRemoveFile = String(index);
      remove.setAttribute("aria-label", "Remove " + file.name);
      remove.innerHTML = icon("close", 12);
      tag.append(name, remove);
      item.append(tag);
      return item;
    }));
    list.hidden = !input.files.length;
  }

  function removeDropFile(zone, input, index) {
    const transfer = new DataTransfer();
    [...input.files].forEach((file, position) => { if (position !== index) transfer.items.add(file); });
    input.files = transfer.files;
    input.dispatchEvent(new Event("change", { bubbles: true }));
    const remaining = [...zone.querySelectorAll("[data-evo-remove-file]")];
    (remaining[Math.min(index, remaining.length - 1)] || zone.querySelector("[data-evo-browse]") || input).focus();
  }

  /* v1.7.0 combobox: a well of removable tags plus a filter field over an .evo-overlay listbox. */
  let comboId = 0;
  function comboParts(box) {
    const list = box.querySelector(".evo-combobox__list");
    return {
      input: box.querySelector(".evo-combobox__input"), list, tags: box.querySelector(".evo-combobox__tags"),
      options: list ? [...list.querySelectorAll('[role="option"]')] : []
    };
  }
  const comboSelected = option => option.getAttribute("aria-selected") === "true";
  const comboValue = option => option.dataset.value ?? option.textContent.trim();

  function comboRender(box) {
    const { input, list, tags, options } = comboParts(box);
    if (!input || !list || !tags) return;
    if (!list.id) {
      let id;
      do { id = "evo-combobox-" + ++comboId; } while (document.getElementById(id));
      list.id = id;
    }
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-multiselectable", "true");
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-controls", list.id);
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-expanded", String(!list.hidden));
    options.forEach((option, index) => {
      if (!option.id) option.id = list.id + "-" + index;
      if (!option.querySelector(".evo-combobox__check")) option.insertAdjacentHTML("afterbegin", '<span class="evo-combobox__check" aria-hidden="true">' + icon("check", 12) + "</span>");
      option.setAttribute("aria-selected", String(comboSelected(option)));
    });
    tags.replaceChildren(...options.filter(comboSelected).map(option => {
      const item = document.createElement("li");
      const tag = document.createElement("span");
      const label = document.createElement("span");
      const remove = document.createElement("button");
      tag.className = "evo-tag";
      label.className = "evo-tag__label";
      label.textContent = option.dataset.label || option.textContent.trim();
      remove.type = "button";
      remove.className = "evo-tag__remove";
      remove.dataset.evoComboboxRemove = option.id;
      remove.setAttribute("aria-label", "Remove " + label.textContent);
      remove.innerHTML = icon("close", 12);
      tag.append(label, remove);
      item.append(tag);
      return item;
    }));
    const name = box.getAttribute("data-name");
    if (name) {
      for (const field of box.querySelectorAll("input[data-evo-combobox-value]")) field.remove();
      for (const option of options.filter(comboSelected)) {
        const field = document.createElement("input");
        field.type = "hidden";
        field.name = name;
        field.value = comboValue(option);
        field.setAttribute("data-evo-combobox-value", "");
        box.append(field);
      }
    }
  }

  function comboActive(box, option) {
    const { input, list, options } = comboParts(box);
    for (const item of options) item.classList.toggle("is-active", item === option);
    if (!option) { input.removeAttribute("aria-activedescendant"); return; }
    input.setAttribute("aria-activedescendant", option.id);
    const top = option.offsetTop;
    const bottom = top + option.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
  }

  function comboOpen(box, open) {
    const { input, list } = comboParts(box);
    list.hidden = !open;
    input.setAttribute("aria-expanded", String(open));
    if (open) { comboPlace(box); return; }
    comboActive(box, null);
    const empty = box.querySelector(".evo-combobox__empty");
    if (empty) empty.hidden = true;
    comboPlace(box);
  }

  function comboFilter(box, open = true) {
    const { input, list, options } = comboParts(box);
    const query = input.value.trim().toLowerCase();
    for (const option of options) option.hidden = Boolean(query) && !option.textContent.toLowerCase().includes(query);
    const visible = options.filter(option => !option.hidden);
    // The listbox holds only options; a query with no match shows the sibling empty note in its place.
    comboOpen(box, open && visible.length > 0);
    const empty = box.querySelector(".evo-combobox__empty");
    if (empty) empty.hidden = !(open && !visible.length);
    comboPlace(box);
    if (open) comboActive(box, visible[0]);
  }

  function comboToggle(box, option) {
    option.setAttribute("aria-selected", String(!comboSelected(option)));
    comboRender(box);
    emit(box, "evo:combobox", { values: comboParts(box).options.filter(comboSelected).map(comboValue) });
  }

  function comboKey(box, event) {
    const { input, list, options } = comboParts(box);
    const visible = options.filter(option => !option.hidden);
    const active = options.find(option => option.classList.contains("is-active"));
    const open = !list.hidden;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) { comboFilter(box, true); return true; }
      const index = visible.indexOf(active);
      comboActive(box, visible[event.key === "ArrowDown" ? Math.min(visible.length - 1, index + 1) : Math.max(0, index - 1)]);
      return true;
    }
    if (event.key === "Enter" && open && active) {
      event.preventDefault();
      comboToggle(box, active);
      input.value = "";
      comboFilter(box, true);
      comboActive(box, active);
      return true;
    }
    if (event.key === "Escape" && (open || input.value || box.querySelector(".evo-combobox__empty:not([hidden])"))) {
      event.preventDefault();
      event.stopPropagation();
      if (open) comboOpen(box, false);
      else { input.value = ""; comboFilter(box, false); }
      return true;
    }
    if (event.key === "Backspace" && !input.value) {
      const last = options.filter(comboSelected).at(-1);
      if (last) { event.preventDefault(); comboToggle(box, last); }
      return true;
    }
    return false;
  }

  /* v1.8.0 EVO OS Date Picker: an ISO text field in a recessed well plus a themed top-layer calendar (no OS chrome). */
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const pad2 = value => String(value).padStart(2, "0");
  const isoOf = date => String(date.getFullYear()).padStart(4, "0") + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate());
  const dayOf = (year, month, day) => {
    const date = new Date(2000, 0, 1);
    date.setFullYear(year, month, day);
    return date;
  };
  const addDays = (date, days) => dayOf(date.getFullYear(), date.getMonth(), date.getDate() + days);
  function addMonths(date, months) {
    const target = dayOf(date.getFullYear(), date.getMonth() + months, 1);
    const last = dayOf(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    return dayOf(target.getFullYear(), target.getMonth(), Math.min(date.getDate(), last));
  }
  // Canonical YYYY-MM-DD only: surrounding whitespace is not a date.
  function parseIso(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value ?? ""));
    if (!match) return null;
    const [year, month, day] = match.slice(1).map(Number);
    const date = dayOf(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day ? date : null;
  }
  const dateLimits = input => ({ min: parseIso(input.getAttribute("min")), max: parseIso(input.getAttribute("max")) });
  const inRange = (date, { min, max }) => !(min && date < min) && !(max && date > max);
  const clampDate = (date, { min, max }) => min && date < min ? min : max && date > max ? max : date;
  const dateFocus = new WeakMap();
  const openDates = new Set();
  let dateId = 0;

  function dateParts(wrap) {
    return {
      input: wrap.querySelector("input.evo-date__input") || wrap.querySelector("input"),
      button: wrap.querySelector(".evo-date__btn"), panel: wrap.querySelector(".evo-datepicker")
    };
  }

  // A typed value must be a real ISO date inside min and max; the field reports it through native constraint validation.
  function dateValidate(input) {
    const value = input.value;
    const date = parseIso(value);
    const limits = dateLimits(input);
    input.setCustomValidity(!value ? "" : !date ? "Enter a date as YYYY-MM-DD."
      : limits.min && date < limits.min ? "Choose " + isoOf(limits.min) + " or later."
      : limits.max && date > limits.max ? "Choose " + isoOf(limits.max) + " or earlier." : "");
  }

  function dateRender(wrap, focusDate) {
    const { input, panel } = dateParts(wrap);
    const limits = dateLimits(input);
    const selected = parseIso(input.value);
    const now = new Date();
    const today = dayOf(now.getFullYear(), now.getMonth(), now.getDate());
    const focus = clampDate(focusDate || selected || today, limits);
    dateFocus.set(wrap, focus);
    const label = monthNames[focus.getMonth()] + " " + focus.getFullYear();
    const titleId = panel.id + "-title";
    const first = dayOf(focus.getFullYear(), focus.getMonth(), 1);
    const start = addDays(first, -first.getDay());
    const rows = Array.from({ length: 6 }, (_, week) => '<div class="evo-datepicker__row" role="row">' + Array.from({ length: 7 }, (_, weekday) => {
      const date = addDays(start, week * 7 + weekday);
      const iso = isoOf(date);
      const chosen = Boolean(selected) && iso === isoOf(selected);
      return `<button type="button" role="gridcell" class="evo-datepicker__day" data-date="${iso}" tabindex="${iso === isoOf(focus) ? 0 : -1}"`
        + ` aria-selected="${chosen}" aria-label="${weekdayNames[date.getDay()]}, ${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}"`
        + (iso === isoOf(today) ? ' aria-current="date"' : "") + (date.getMonth() !== focus.getMonth() ? " data-outside" : "")
        + (inRange(date, limits) ? "" : " disabled") + `>${date.getDate()}</button>`;
    }).join("") + "</div>").join("");
    panel.innerHTML = `<div class="evo-datepicker__head">`
      + `<button type="button" class="evo-datepicker__nav" data-evo-date-step="-1" aria-label="Previous month"${limits.min && first <= limits.min ? " disabled" : ""}>‹</button>`
      + `<span class="evo-datepicker__title" id="${titleId}" aria-live="polite">${label}</span>`
      + `<button type="button" class="evo-datepicker__nav" data-evo-date-step="1" aria-label="Next month"${limits.max && dayOf(focus.getFullYear(), focus.getMonth() + 1, 0) >= limits.max ? " disabled" : ""}>›</button></div>`
      + `<div class="evo-datepicker__grid" role="grid" aria-labelledby="${titleId}">`
      + `<div class="evo-datepicker__row evo-datepicker__week" role="row">${weekdayNames.map(name => `<span role="columnheader" aria-label="${name}">${name.slice(0, 2)}</span>`).join("")}</div>${rows}</div>`
      + `<div class="evo-datepicker__foot"><button type="button" class="evo-key evo-key--sm" data-evo-date-clear>Clear</button>`
      + `<button type="button" class="evo-key evo-key--sm" data-evo-date-today${inRange(today, limits) ? "" : " disabled"}>Today</button></div>`;
  }

  function dateMove(wrap, date) {
    const { input, panel } = dateParts(wrap);
    const target = clampDate(date, dateLimits(input));
    dateRender(wrap, target);
    panel.querySelector('[data-date="' + isoOf(target) + '"]')?.focus();
  }

  function dateSelect(wrap, date) {
    const { input, button, panel } = dateParts(wrap);
    // A field disabled or made read-only while the calendar was open keeps its value.
    if (input.disabled || input.readOnly) {
      if (panel.matches(":popover-open")) panel.hidePopover();
      return;
    }
    const next = date ? isoOf(date) : "";
    // The prototype setter keeps React's value tracker honest, so a controlled field still sees onChange.
    const setter = window.HTMLInputElement && Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
    if (setter) setter.call(input, next);
    else input.value = next;
    dateValidate(input);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    emit(input, "evo:date", { value: next });
    if (panel.matches(":popover-open")) panel.hidePopover();
    button?.focus({ preventScroll: true });
  }

  // Desktop anchors under the field; a phone shows the calendar as a bottom sheet (CSS) so Clear and Today never scroll away.
  const dateReposition = wrap => {
    const { panel } = dateParts(wrap);
    if (!panel?.matches(":popover-open")) return;
    if (mobile?.matches) for (const property of ["left", "top", "bottom", "max-height"]) panel.style.removeProperty(property);
    else anchorPanel(panel, wrap, "min(75dvh, 380px)");
  };

  function wireDate(wrap) {
    if (wrap.hasAttribute("data-evo-date-bound")) return;
    const input = wrap.querySelector("input");
    if (!input) return;
    wrap.setAttribute("data-evo-date-bound", "");
    wrap.classList.add("evo-date");
    input.setAttribute("data-evo-date-bound", "");
    if (input.type === "date") input.type = "text";
    input.classList.add("evo-date__input");
    input.setAttribute("inputmode", "numeric");
    input.setAttribute("autocomplete", "off");
    if (!input.hasAttribute("placeholder")) input.setAttribute("placeholder", "YYYY-MM-DD");
    let { button, panel } = dateParts(wrap);
    if (!panel) {
      panel = document.createElement("div");
      wrap.append(panel);
    }
    if (!panel.id) {
      // The field's own id is tried once; a taken id falls through to a counter, so a collision can never loop.
      const free = id => !document.getElementById(id) || document.getElementById(id) === panel;
      let id = input.id ? input.id + "-calendar" : "";
      while (!id || !free(id)) id = "evo-date-" + ++dateId + "-calendar";
      panel.id = id;
    }
    panel.classList.add("evo-popover__panel", "evo-datepicker");
    panel.setAttribute("popover", "auto");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Choose date");
    if (!button) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "evo-date__btn";
      panel.before(button);
    }
    // An empty authored key (React renders it childless) gets the calendar icon; React never reconciles those children.
    if (!button.firstElementChild) button.innerHTML = icon("calendar", 16);
    button.setAttribute("aria-label", "Choose date");
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", panel.id);
    button.setAttribute("popovertarget", panel.id);
    button.disabled = input.disabled || input.readOnly;
    input.addEventListener("input", () => dateValidate(input));
    input.addEventListener("blur", () => dateValidate(input));
    dateValidate(input);
    panel.addEventListener("beforetoggle", event => {
      const open = event.newState === "open";
      if (open && (input.disabled || input.readOnly)) { event.preventDefault(); return; }
      button.setAttribute("aria-expanded", String(open));
      if (open) dateRender(wrap);
    });
    panel.addEventListener("toggle", event => {
      if (event.newState !== "open") { openDates.delete(wrap); return; }
      openDates.add(wrap);
      dateReposition(wrap);
      panel.querySelector('.evo-datepicker__day[tabindex="0"]')?.focus({ preventScroll: true });
    });
    panel.addEventListener("click", event => {
      const target = event.target.closest?.("button");
      if (!target || target.disabled) return;
      if (target.dataset.date) dateSelect(wrap, parseIso(target.dataset.date));
      else if (target.dataset.evoDateStep) {
        dateMove(wrap, addMonths(dateFocus.get(wrap), Number(target.dataset.evoDateStep)));
        // Keep focus on the month key the user pressed, unless the month moved it away (disabled at a limit).
        const step = panel.querySelector('[data-evo-date-step="' + target.dataset.evoDateStep + '"]');
        if (step && !step.disabled) step.focus();
      } else if (target.hasAttribute("data-evo-date-clear")) dateSelect(wrap, null);
      else if (target.hasAttribute("data-evo-date-today")) {
        const now = new Date();
        dateSelect(wrap, dayOf(now.getFullYear(), now.getMonth(), now.getDate()));
      }
    });
    panel.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        panel.hidePopover();
        button.focus({ preventScroll: true });
        return;
      }
      const day = event.target.closest?.(".evo-datepicker__day");
      const focus = dateFocus.get(wrap);
      if (!day || !focus) return;
      const moves = {
        ArrowLeft: () => addDays(focus, -1), ArrowRight: () => addDays(focus, 1),
        ArrowUp: () => addDays(focus, -7), ArrowDown: () => addDays(focus, 7),
        PageUp: () => addMonths(focus, event.shiftKey ? -12 : -1), PageDown: () => addMonths(focus, event.shiftKey ? 12 : 1),
        Home: () => addDays(focus, -focus.getDay()), End: () => addDays(focus, 6 - focus.getDay())
      };
      if (!Object.hasOwn(moves, event.key)) return;
      event.preventDefault();
      dateMove(wrap, moves[event.key]());
    });
  }

  // Auto-enhance a plain date field: wrap it, keep every attribute, and swap the OS picker for the Evo calendar.
  function enhanceDate(input) {
    const existing = input.closest(".evo-date");
    if (existing) { wireDate(existing); return; }
    const wrap = document.createElement("div");
    wrap.className = "evo-date";
    input.before(wrap);
    wrap.append(input);
    wireDate(wrap);
  }

  function emit(node, type, detail) {
    node.dispatchEvent(new CustomEvent(type, { bubbles: true, detail }));
  }

  function click(event) {
    const target = event.target;
    if (typeof target.closest !== "function") return;
    const opener = target.closest("[data-evo-dialog-open]");
    const closer = target.closest("[data-evo-dialog-close]");
    if (opener) openDialog(opener.dataset.evoDialogOpen, opener);
    if (closer) {
      const dialog = closer.closest("dialog");
      if (isPanel(dialog)) closePanel(dialog);
      else closeDialog(dialog, closer.dataset.evoDialogClose);
    }
    const panelCloser = target.closest("[data-evo-panel-close]");
    if (panelCloser) closePanel(byId(panelCloser.dataset.evoPanelClose) || panelCloser.closest(".evo-sidepanel, .evo-app__drawer"));
    const wideToggle = target.closest("[data-evo-panel-wide]");
    if (wideToggle) panelWide(byId(wideToggle.dataset.evoPanelWide) || wideToggle.closest(".evo-sidepanel, .evo-app__drawer"));
    if (target.matches("dialog:modal")) {
      const bounds = target.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeDialog(target);
    }

    const tab = target.closest(".evo-tab[data-evo-panel]");
    const list = tab?.closest('[role="tablist"]');
    if (list) selectTab(list, tab, false, true);

    const drawerToggle = target.closest("[data-evo-drawer-toggle], [data-evo-panel-toggle]");
    const drawer = byId(drawerToggle?.dataset.evoDrawerToggle || drawerToggle?.dataset.evoPanelToggle);
    if (drawer) togglePanel(drawer, drawerToggle);

    const menuTrigger = target.closest("[data-evo-menu-toggle]");
    const menu = menuTrigger?.closest("[data-evo-menu]");
    if (menu) {
      if (menu === activeMenu) hideMenu();
      else showMenu(menu);
    } else if (activeMenu) {
      const command = target.closest('[role^="menuitem"]');
      if (command && activeMenu.contains(command) && !command.matches(":disabled,[aria-disabled=true]")) hideMenu(true);
      else if (!activeMenu.contains(target)) hideMenu();
    }

    const preset = target.closest(".evo-preset");
    const presets = preset?.parentElement;
    if (presets?.classList.contains("evo-presets") && !preset.hasAttribute("data-evo-controlled")) {
      const attribute = preset.hasAttribute("aria-selected") ? "aria-selected" : "aria-pressed";
      for (const button of presets.querySelectorAll(".evo-preset")) button.setAttribute(attribute, String(button === preset));
      const selector = presets.dataset.evoChartTarget;
      const host = selector && document.querySelector(selector);
      if (host && preset.dataset.value) chart(host, preset.dataset.value, host._evoOpts || {});
      emit(preset, "evo:preset", { value: preset.dataset.value || preset.textContent.trim() });
    }
    const lever = target.closest(".evo-lever");
    if (lever && !lever.matches(":disabled,[aria-disabled=true],[data-evo-controlled]")) {
      const on = lever.getAttribute("aria-checked") !== "true";
      lever.setAttribute("aria-checked", String(on));
      emit(lever, "evo:toggle", { on });
    }
    const row = target.closest("[data-evo-select] tbody tr");
    if (row) {
      for (const item of row.parentElement.children) item.setAttribute("aria-selected", String(item === row));
      emit(row, "evo:select", { id: row.dataset.id });
    }
    const decision = target.closest("[data-evo-approve], [data-evo-decline]");
    const card = decision?.closest(".evo-approval");
    if (card && !card.classList.contains("is-done")) {
      card.classList.add("is-done");
      emit(card, "evo:decision", { approve: decision.hasAttribute("data-evo-approve"), id: card.dataset.id });
      // v1.9.0: focus moves to the next decision, else the empty state's action or the panel's Close, never to <body>.
      const sibling = () => [card.nextElementSibling, card.previousElementSibling].find(node => node?.matches?.(".evo-approval:not(.is-done)"));
      setTimeout(() => {
        const held = card.contains(document.activeElement);
        const host = card.closest(".evo-sidepanel, .evo-app__drawer, .evo-stack") || card.parentElement;
        const panel = card.closest(".evo-sidepanel, .evo-app__drawer");
        const next = sibling()?.querySelector("[data-evo-approve]");
        card.remove();
        if (!held && document.activeElement && document.activeElement !== document.body) return;
        (next || host?.querySelector(".evo-empty:not([hidden]) :is(button, a)")
          || panel?.querySelector("[data-evo-dialog-close], [data-evo-panel-close]"))?.focus({ preventScroll: true });
      }, 380);
    }

    const zone = target.closest(".evo-dropzone");
    const fileInput = zone?.querySelector('input[type="file"]');
    if (fileInput) {
      const removeFile = target.closest("[data-evo-remove-file]");
      if (removeFile) removeDropFile(zone, fileInput, Number(removeFile.dataset.evoRemoveFile));
      else if (!fileInput.disabled && (target.closest("[data-evo-browse]")
        || (!zone.matches("label") && !target.closest("button, a, input, select, textarea, label, .evo-dropzone__files")))) fileInput.click();
    }

    const combo = target.closest(".evo-combobox");
    if (combo) {
      const parts = comboParts(combo);
      const removeTag = target.closest("[data-evo-combobox-remove]");
      const option = target.closest('[role="option"]');
      if (removeTag) {
        const chosen = parts.options.find(item => item.id === removeTag.dataset.evoComboboxRemove);
        if (chosen) comboToggle(combo, chosen);
        parts.input?.focus();
      } else if (option && parts.list?.contains(option)) {
        comboToggle(combo, option);
        comboActive(combo, option);
        parts.input?.focus();
      } else if (target.closest(".evo-combobox__field") && parts.input) {
        parts.input.focus();
        comboFilter(combo, true);
      }
    }
  }

  function next(items, current, key) {
    if (key === "Home") return items[0];
    if (key === "End") return items.at(-1);
    const index = items.indexOf(current);
    const forward = key === "ArrowRight" || key === "ArrowDown";
    return items[index < 0 ? (forward ? 0 : items.length - 1) : (index + (forward ? 1 : -1) + items.length) % items.length];
  }

  function setDial(dial, angle) {
    dial.style.setProperty("--angle", angle + "deg");
    dial.setAttribute("aria-valuenow", String(Math.round(angle)));
    if (dial.dataset.evoDial === "light") set({ angle: Math.round((angle + 180) % 360) });
    emit(dial, "evo:dial", { angle });
  }

  function keydown(event) {
    const { target, key } = event;
    if (typeof target.closest !== "function") return;
    if (typeof key === "string" && (event.metaKey || event.ctrlKey) && !event.altKey && key.toLowerCase() === "k" && !event.defaultPrevented) {
      const search = [...document.querySelectorAll(".evo-topbar__search")].find(node => node.getClientRects().length);
      if (search) { event.preventDefault(); search.click(); return; }
    }
    const grip = target.closest(".evo-sidepanel__grip");
    if (grip && gripKey(grip, event)) return;
    const comboInput = target.closest(".evo-combobox__input");
    if (comboInput && comboKey(comboInput.closest(".evo-combobox"), event)) return;
    const tab = target.closest(".evo-tab[data-evo-panel]");
    const list = tab?.closest('[role="tablist"]');
    if (list && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(key)) {
      const enabled = tabs(list).filter(item => !item.matches(":disabled,[aria-disabled=true]"));
      event.preventDefault();
      selectTab(list, next(enabled, tab, key), true, true);
      return;
    }

    const trigger = target.closest("[data-evo-menu-toggle]");
    const menu = trigger?.closest("[data-evo-menu]");
    if (menu && ["ArrowDown", "ArrowUp"].includes(key)) {
      event.preventDefault();
      showMenu(menu, key === "ArrowUp");
      return;
    }
    if (activeMenu?.contains(target)) {
      if (key === "Escape") { event.preventDefault(); hideMenu(true); return; }
      if (["ArrowDown", "ArrowUp", "Home", "End"].includes(key)) {
        event.preventDefault();
        next(menuItems(menuParts(activeMenu).panel), target, key)?.focus();
        return;
      }
    }

    const dialog = target.closest("dialog:modal");
    if (dialog && key === "Tab") {
      const stops = focusStops(dialog);
      const edge = event.shiftKey ? stops[0] : stops.at(-1);
      if (!stops.includes(document.activeElement) || document.activeElement === edge) {
        event.preventDefault();
        ((event.shiftKey ? stops.at(-1) : stops[0]) || dialog).focus();
      }
    }
    // v1.9.0: Escape closes an open panel from inside it, from its trigger, or from the page when nothing else has focus.
    const trap = target.closest(".evo-sidepanel");
    if (trap && key === "Tab" && panelModal.get(trap) && openDrawers.has(trap)) {
      const stops = focusStops(trap);
      const edge = event.shiftKey ? stops[0] : stops.at(-1);
      if (!stops.includes(document.activeElement) || document.activeElement === edge) {
        event.preventDefault();
        ((event.shiftKey ? stops.at(-1) : stops[0]) || trap).focus();
      }
    }
    if (key === "Escape" && !event.defaultPrevented && !target.closest("[popover]") && (!dialog || isPanel(dialog))) {
      const toggle = target.closest("[data-evo-drawer-toggle], [data-evo-panel-toggle]");
      const panel = target.closest(".evo-sidepanel, .evo-app__drawer")
        || byId(toggle?.dataset.evoDrawerToggle || toggle?.dataset.evoPanelToggle)
        || (target === document.body || target === root ? [...openDrawers].at(-1) : null);
      if (panel && openDrawers.has(panel)) { event.preventDefault(); closePanel(panel); }
    }

    const cap = target.closest(".evo-key");
    if (cap && (key === "Enter" || key === " ")) {
      cap.classList.add("is-down");
      setTimeout(() => cap.classList.remove("is-down"), 120);
    }
    const dial = target.closest(".evo-dial");
    if (dial && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(key)) {
      event.preventDefault();
      const angle = parseFloat(dial.style.getPropertyValue("--angle")) || 0;
      const step = key === "ArrowRight" || key === "ArrowUp" ? 5 : -5;
      setDial(dial, key === "Home" ? 0 : key === "End" ? 359 : (angle + step + 360) % 360);
    }
  }

  function dialPointer(event) {
    const dial = event.target.closest?.(".evo-dial");
    if (!dial || event.button !== 0 || !event.isPrimary) return;
    event.preventDefault();
    dial.focus();
    dial.setPointerCapture(event.pointerId);
    const bounds = dial.getBoundingClientRect();
    const move = point => {
      const angle = Math.atan2(point.clientY - bounds.top - bounds.height / 2, point.clientX - bounds.left - bounds.width / 2) * 180 / Math.PI;
      setDial(dial, (angle + 450) % 360);
    };
    move(event);
    dial.addEventListener("pointermove", move);
    dial.addEventListener("lostpointercapture", () => dial.removeEventListener("pointermove", move), { once: true });
  }

  let bound = false;
  const plotSizes = new WeakMap();
  const renderedRuns = new WeakMap();
  const observer = window.ResizeObserver ? new window.ResizeObserver(entries => {
    for (const { target } of entries) {
      if (!target.isConnected) { observer.unobserve(target); continue; }
      const size = target.clientWidth + "x" + target.clientHeight;
      if (size !== plotSizes.get(target)) {
        plotSizes.set(target, size);
        chart(target, target.dataset.evoChart, target._evoOpts);
      }
    }
  }) : null;

  const scrollObserver = window.ResizeObserver ? new window.ResizeObserver(entries => {
    for (const { target } of entries) target.isConnected ? syncScrollX(target) : scrollObserver.unobserve(target);
  }) : null;

  function init(scope = document) {
    if (typeof scope?.querySelectorAll !== "function") return;
    if (!bound) {
      document.addEventListener("click", click);
      document.addEventListener("keydown", keydown);
      document.addEventListener("pointerdown", dialPointer);
      document.addEventListener("pointerdown", gripPointer);
      document.addEventListener("dblclick", gripReset);
      document.addEventListener("focusout", event => {
        if (activeMenu?.contains(event.target) && event.relatedTarget && !activeMenu.contains(event.relatedTarget)) hideMenu();
        const box = event.target.closest?.(".evo-combobox");
        if (box && !box.contains(event.relatedTarget) && comboParts(box).list) comboOpen(box, false);
      });
      document.addEventListener("change", event => {
        const zone = event.target.closest?.(".evo-dropzone");
        if (zone && event.target.matches('input[type="file"]')) renderDropzone(zone);
      });
      document.addEventListener("reset", event => {
        const form = event.target;
        if (typeof form?.querySelectorAll !== "function" && !form?.elements) return;
        queueMicrotask(() => {
          if (typeof form.querySelectorAll === "function") {
            for (const zone of form.querySelectorAll(".evo-dropzone")) renderDropzone(zone);
          }
          const fields = new Set([
            ...(typeof form.querySelectorAll === "function" ? form.querySelectorAll(".evo-date__input") : []),
            ...(form.elements ? [...form.elements].filter(el => el?.classList?.contains("evo-date__input") || el?.matches?.(".evo-date__input")) : [])
          ]);
          for (const field of fields) dateValidate(field);
        });
      });
      document.addEventListener("input", event => {
        if (event.target.matches?.(".evo-combobox__input")) comboFilter(event.target.closest(".evo-combobox"), true);
      });
      // Open date calendars follow their field on scroll and resize.
      const repositionDates = () => {
        for (const wrap of openDates) wrap.isConnected ? dateReposition(wrap) : openDates.delete(wrap);
        for (const box of openCombos) box.isConnected ? comboPlace(box) : openCombos.delete(box);
      };
      window.addEventListener("resize", () => { if (openDrawers.size) syncPanelOffset(); syncToastBars(); }, { passive: true });
      window.addEventListener("scroll", event => { if (event.target?.classList?.contains("evo-scroll-x")) syncScrollX(event.target); }, { capture: true, passive: true });
      window.addEventListener("resize", repositionDates, { passive: true });
      window.addEventListener("scroll", repositionDates, { capture: true, passive: true });
      // Keep focus in the filter field while an option is clicked.
      document.addEventListener("mousedown", event => {
        if (event.target.closest?.(".evo-combobox__list")) event.preventDefault();
      });
      // Top bar popovers sit in the top layer, so they blur the page itself, and anchor to their invoker.
      document.addEventListener("toggle", event => {
        const panel = event.target;
        if (panel.matches?.("details.evo-popover")) { popoverPlace(panel); return; }
        if (event.newState !== "open" || !panel.matches?.(".evo-topbar [popover]:not(.evo-switcher__panel, .evo-launcher__panel)") || !panel.id) return;
        const invoker = document.querySelector('[popovertarget="' + panel.id + '"]');
        if (invoker) anchorPanel(panel, invoker, "min(70dvh, 520px)");
      }, true);
      for (const type of ["dragover", "dragleave", "drop"]) {
        document.addEventListener(type, event => {
          const zone = event.target.closest?.(".evo-dropzone");
          const input = zone?.querySelector('input[type="file"]:enabled');
          if (!input || !event.dataTransfer?.types.includes("Files")) return;
          event.preventDefault();
          zone.toggleAttribute("data-dragging", type === "dragover");
          if (type === "drop" && event.dataTransfer.files.length) {
            const transfer = new DataTransfer();
            for (const file of input.multiple ? event.dataTransfer.files : [event.dataTransfer.files[0]]) transfer.items.add(file);
            input.files = transfer.files;
            input.dispatchEvent(new Event("change", { bubbles: true }));
          }
        });
      }
      mobile?.addEventListener?.("change", () => { remodePanels(); syncToastBars(); rehomeToasts(); });
      wideScreen?.addEventListener?.("change", remodePanels);
      if (document.body && typeof MutationObserver === "function") {
        const watcher = new MutationObserver(records => {
          if (records.some(({ addedNodes, removedNodes }) => addedNodes.length || removedNodes.length)) {
            if (settingsNodes.size) pruneSettings();
            const sources = "template[data-evo-settings], [data-evo-app-settings]";
            discoverSettings(records.flatMap(({ addedNodes }) => [...addedNodes].flatMap(node =>
              node.nodeType !== 1 || node.closest(".evo-switcher__pane") ? [] : [...(node.matches(sources) ? [node] : []), ...node.querySelectorAll(sources)])));
          }
          const selector = switcherSelector + ", .evo-switcher__trigger, .evo-topbar, [data-evo-topbar-host]";
          if (records.some(({ type, target, attributeName, addedNodes, removedNodes }) => type === "attributes"
            ? !(target === root && attributeName === "style") && (target.matches?.(selector) || target.querySelector?.(selector))
            : [...addedNodes, ...removedNodes].some(node => node.matches?.(selector) || node.querySelector?.(selector)))) {
            refreshFloatingSwitcher();
          }
        });
        watcher.observe(root, { subtree: true, childList: true, attributes: true,
          attributeFilter: ["hidden", "class", "style", "inert", "disabled", "data-float"] });
        window.addEventListener("resize", refreshFloatingSwitcher);
        root.addEventListener("evo:change", () => queueMicrotask(refreshFloatingSwitcher));
        // The tab icon follows the World, Accent and app id even when a page writes the attributes without Evo.set,
        // and a launcher's or switcher's live data-current / data-app (a current-app change repaints at once).
        new MutationObserver(records => {
          if (records.some(({ target, attributeName }) => target === root || attributeName !== "data-app" || target.matches?.("[data-evo-switcher]"))) syncFavicon();
        }).observe(root, { attributes: true, subtree: true,
          attributeFilter: ["data-world", "data-accent", "data-evo-app", "data-evo-favicon", "data-current", "data-app"] });
      }
      // Every World or Accent change repaints the tab icon.
      root.addEventListener("evo:change", () => syncFavicon());
      // Another tab saving this app's look (evo.world:<app>, evo.accent:<app>, evo.theme[:<app>]...) restores it here, so
      // World, Accent and the tab icon follow live across tabs.
      // The app is read when the event arrives, so a page whose data-evo-app changes follows that app's keys only.
      window.addEventListener("storage", event => {
        const app = root.getAttribute("data-evo-app") || activeAppearance?.app;
        if (typeof app !== "string" || !app.trim() || typeof event.key !== "string") return;
        const themeScope = appThemeScopes.get(app) ?? (root.getAttribute("data-evo-theme-scope") === "global" ? "global" : "app");
        if (Object.keys(appearanceFields).some(key => appearanceKey(key, { app, themeScope }) === event.key)) restore(app, { themeScope });
      });
      bound = true;
    }
    function nodes(selector) {
      const matches = [...scope.querySelectorAll(selector)];
      if (scope.matches?.(selector)) matches.unshift(scope);
      return matches;
    }
    if (!activeAppearance && root.getAttribute("data-evo-app")) restore();
    discoverSettings(nodes("template[data-evo-settings], [data-evo-app-settings]"));
    for (const host of nodes("[data-evo-switcher]")) mountSwitcher(host);
    for (const host of nodes("[data-evo-launcher]")) mountLauncher(host);
    syncFavicon();
    refreshFloatingSwitcher();
    for (const node of nodes("[data-icon]")) {
      const name = node.getAttribute("data-icon");
      node.outerHTML = icon(Object.hasOwn(P, name) ? name : "grid", Number(node.getAttribute("data-size")) || 16);
    }
    for (const node of nodes("[data-evo-mark]")) node.outerHTML = markSvg;
    for (const box of nodes("[data-evo-combobox]")) comboRender(box);
    for (const input of nodes('input.evo-input[type="date"]:not([data-evo-native]):not([data-evo-date-bound])')) enhanceDate(input);
    for (const wrap of nodes(".evo-date:not([data-evo-date-bound]), [data-evo-date]:not([data-evo-date-bound])")) wireDate(wrap);
    for (const zone of nodes(".evo-dropzone")) renderDropzone(zone);
    for (const grip of nodes(".evo-sidepanel__grip")) wireGrip(grip);
    for (const panel of nodes(".evo-sidepanel, .evo-app__drawer")) bindPanel(panel);
    syncToastBars();
    for (const node of nodes(".evo-scroll-x")) {
      syncScrollX(node);
      scrollObserver?.observe(node);
    }
    for (const node of nodes("[data-runs]")) {
      const pattern = node.getAttribute("data-runs");
      if (renderedRuns.get(node) !== pattern) {
        barcode(node, pattern);
        renderedRuns.set(node, pattern);
      }
    }
    for (const host of nodes("[data-evo-chart]")) {
      if (!host._evoOpts) chart(host, host.dataset.evoChart, {
        compact: host.hasAttribute("data-compact"), seed: Number(host.dataset.seed) || 7,
        now: host.hasAttribute("data-now") ? Number(host.dataset.now) : undefined
      });
      plotSizes.set(host, host.clientWidth + "x" + host.clientHeight);
      observer?.observe(host);
    }
    for (const tabsList of nodes('[role="tablist"]')) {
      const enabled = tabs(tabsList).filter(tab => !tab.matches(":disabled,[aria-disabled=true]"));
      if (enabled.length) selectTab(tabsList, enabled.find(tab => tab.getAttribute("aria-selected") === "true") || enabled[0]);
    }
    initAnalytics(scope);
    initOps(scope);
    initDocs(scope);
  }

  window.Evo = {
    ...window.Evo, version: "1.19.1", worlds: DATA.worlds, accents: DATA.accents,
    set, state, init, chart, barcode, icon, icons: Object.keys(P), series, rng, contrast, token, hex,
    toast, openDialog, closeDialog, mountSwitcher, mountLauncher, setFavicon, faviconSvg, launcherSafeSvg, restore, markSvg,
    sidepanel, openPanel, closePanel, mountChat, markdown: chatKit.markdown, railTransport: chatKit.railTransport,
    registerSettings, registerAppSettings: registerSettings, openSettings, openSwitcher: openSettings,
    annotatedTrend, stageFunnel, publishingCalendar, confirmCard, sparklineCell,
    attemptLadder, creditPoolMeter, freshnessStamp, appCodeRecipe, maskedValue, createDiscreet, maskText, maskData,
    /* v1.18.0: the Cog's shared Workspace folder override. state(appId) is Rail's last confirmed answer (or null);
       load(appId, { railUrl }) asks Rail once so a page can use a saved override before the Cog ever opens. */
    workspace: { state: (appId, options) => workspaceBridge.snapshot(appId, options), load: (appId, options) => workspaceBridge.load(appId, options) },
    /* v1.19.0 Guided Studio docs primitives and the contextual Docs drawer: generic and caller-driven. */
    docsAppearance: docsKit.docsAppearance, docsDrawer: docsKit.docsDrawer, docSummaryStrip: docsKit.docSummaryStrip, depthToggle: docsKit.depthToggle,
    archDiagram: docsKit.archDiagram, workflowRail: docsKit.workflowRail, apiPropertyTable: docsKit.apiPropertyTable, docSearch: docsKit.docSearch
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => init(), { once: true });
  else init();
  window.dispatchEvent?.(new Event("evo:ready"));
})();
