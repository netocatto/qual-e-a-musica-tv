// Acervo do jogo. Uma música por linha: Título|Artista|Ano
// Ano com ~ na frente é só a época aproximada: serve para o filtro e não aparece na TV.
// Para incluir músicas, é só acrescentar linhas. O jogo procura a prévia no Deezer na hora.
// Confira se tudo é encontrado abrindo confere.html.
(function (G) {
  'use strict';
  const lista = (cat, txt) => txt.trim().split('\n').map((l) => { const [t, a, ano] = l.split('|'), ap = ano[0] === '~'; return { t, a, ano: ap ? 0 : +ano, ep: +ano.replace('~', ''), cat }; });
  const MUSICAS = [].concat(
    lista('raiz', `
Estrada da Vida|Milionário & José Rico|1977
Telefone Mudo|Trio Parada Dura|1983
As Andorinhas|Trio Parada Dura|1985
Romaria|Renato Teixeira|1977
Tocando em Frente|Almir Sater|1991
Saudade da Minha Terra|Chitãozinho & Xororó|1996
Cabocla Tereza|Tonico & Tinoco|1960
O Menino da Porteira|Sérgio Reis|1973
Panela Velha|Sérgio Reis|1983
Chalana|Almir Sater|1992
Pagode em Brasília|Tião Carreiro & Pardinho|1961
Boi Soberano|Tião Carreiro & Pardinho|1966
Rei do Gado|Tião Carreiro & Pardinho|1961
Cuitelinho|Pena Branca & Xavantinho|1980
Moda da Pinga|Inezita Barroso|1953
Índia|Cascatinha & Inhana|1952
Meu Primeiro Amor|Cascatinha & Inhana|1952
Chico Mineiro|Tonico & Tinoco|1946
Tristeza do Jeca|Tonico & Tinoco|1958
Coração de Luto|Teixeirinha|1960
Querência Amada|Teixeirinha|1975
Sonhei com Você|Milionário & José Rico|1981
Vá pro Inferno com Seu Amor|Milionário & José Rico|1976
Filho Adotivo|Sérgio Reis|1981
Fuscão Preto|Trio Parada Dura|1981
Poeira|Duo Glacial|1967
Mágoa de Boiadeiro|Pedro Bento & Zé da Estrada|1967
Ferreirinha|Zé Carreiro & Carreirinho|1950
Amargurado|Tião Carreiro & Pardinho|1975
Caminheiro|Liu & Léu|1973
O Cio da Terra|Pena Branca & Xavantinho|1980
`),
    lista('romantico', `
Evidências|Chitãozinho & Xororó|1990
Fio de Cabelo|Chitãozinho & Xororó|1982
Alô|Chitãozinho & Xororó|1999
É o Amor|Zezé Di Camargo & Luciano|1991
No Dia em Que Eu Saí de Casa|Zezé Di Camargo & Luciano|1995
Pão de Mel|Zezé Di Camargo & Luciano|1997
Pense em Mim|Leandro & Leonardo|1990
Entre Tapas e Beijos|Leandro & Leonardo|1989
Temporal de Amor|Leandro & Leonardo|1992
Não Aprendi a Dizer Adeus|Leandro & Leonardo|1991
Boate Azul|Bruno & Marrone|2001
Dormi na Praça|Bruno & Marrone|2001
Choram as Rosas|Bruno & Marrone|2004
Vida Vazia|Bruno & Marrone|2005
Nuvem de Lágrimas|Fafá de Belém|1989
Estoy Enamorado|Donato & Estéfano|1995
Sinônimos|Zé Ramalho|2004
Ainda Ontem Chorei de Saudade|João Mineiro & Marciano|1985
Seu Amor Ainda É Tudo|João Mineiro & Marciano|1985
Vá com Deus|Roberta Miranda|1987
São Tantas Coisas|Roberta Miranda|1986
Nova York|Chrystian & Ralf|1989
Ausência|Chrystian & Ralf|1986
Pedaço de Minha Vida|Matogrosso & Mathias|1986
De Igual pra Igual|Matogrosso & Mathias|1984
Solidão|Leandro & Leonardo|1987
Cerveja|Leonardo|1999
Mano|Leonardo|1999
Coração Está em Pedaços|Zezé Di Camargo & Luciano|1992
Adoro Amar Você|Daniel|1997
Estou Apaixonado|João Paulo & Daniel|1996
Te Amo Cada Vez Mais|João Paulo & Daniel|1997
Página de Amigos|Chitãozinho & Xororó|1995
Brincar de Ser Feliz|Chitãozinho & Xororó|1992
Ela É Demais|Rick & Renner|1998
Dois Corações e Uma História|Zezé Di Camargo & Luciano|1998
Dou a Vida por um Beijo|Zezé Di Camargo & Luciano|1999
Por um Minuto|Bruno & Marrone|2001
Bijuteria|Bruno & Marrone|2004
1, 2, 3|Gian & Giovani|1996
Azul|Edson & Hudson|2002
Porta-Retrato|Edson & Hudson|2005
Vestido de Seda|Teodoro & Sampaio|1994
Filha|Rick & Renner|2001
Cumade e Cumpade|Leandro & Leonardo|1998
`),
    lista('universitario', `
Ai Se Eu Te Pego|Michel Teló|2011
Fugidinha|Michel Teló|2010
Balada|Gusttavo Lima|2011
Meteoro|Luan Santana|2009
Te Vivo|Luan Santana|2011
Escreve Aí|Luan Santana|2015
Chora, Me Liga|João Bosco & Vinícius|2009
10%|Maiara & Maraisa|2015
Sosseguei|Jorge & Mateus|2015
Pode Chorar|Jorge & Mateus|2007
Amo Noite e Dia|Jorge & Mateus|2010
Cuida Bem Dela|Henrique & Juliano|2014
Domingo de Manhã|Marcos & Belutti|2014
Camaro Amarelo|Munhoz & Mariano|2012
Fada|Victor & Leo|2007
Borboletas|Victor & Leo|2008
Tem Que Ser Você|Victor & Leo|2007
Leilão|César Menotti & Fabiano|2005
Caso Marcado|César Menotti & Fabiano|2005
Ciumenta|César Menotti & Fabiano|2005
Sinais|Luan Santana|2010
Você Não Sabe o Que É Amor|Luan Santana|2010
Cê Topa?|Luan Santana|2013
Inventor dos Amores|Gusttavo Lima|2009
Gatinha Assanhada|Gusttavo Lima|2012
Madri|Fernando & Sorocaba|2010
As Mina Pira|Fernando & Sorocaba|2012
Paga Pau|Fernando & Sorocaba|2008
Eu Quero Tchu, Eu Quero Tcha|João Lucas & Marcelo|2012
Lê Lê Lê|João Neto & Frederico|2011
Crime Perfeito|João Neto & Frederico|2010
Curtição|João Bosco & Vinícius|2008
E Daí?|Guilherme & Santiago|2010
Jogado na Rua|Guilherme & Santiago|2009
Suíte 14|Henrique & Diego|2014
Te Esperando|Luan Santana|2013
Bara Bará Bere Berê|Michel Teló|2012
Ei, Psiu! Beijo Me Liga|Michel Teló|2009
Pássaro de Fogo|Paula Fernandes|2009
Pra Você|Paula Fernandes|2010
Não Precisa|Paula Fernandes|2011
Aquele 1%|Marcos & Belutti|2015
Então Foge|Marcos & Belutti|2013
Louca de Saudade|Jorge & Mateus|2011
Flor|Jorge & Mateus|2012
Vem Ni Mim Dodge Ram|Israel Novaes|2012
Vó, Tô Estourado|Israel Novaes|2012
Recaídas|Henrique & Juliano|2013
Você de Volta|Maria Cecília & Rodolfo|2009
Logo Eu|Jorge & Mateus|2013
`),
    lista('atual', `
Apelido Carinhoso|Gusttavo Lima|2017
Bloqueado|Gusttavo Lima|2021
Infiel|Marília Mendonça|2016
Eu Sei de Cor|Marília Mendonça|2016
Supera|Marília Mendonça|2019
Ciumeira|Marília Mendonça|2018
Graveto|Marília Mendonça|2020
50 Reais|Naiara Azevedo|2016
Medo Bobo|Maiara & Maraisa|2016
Largado às Traças|Zé Neto & Cristiano|2018
Notificação Preferida|Zé Neto & Cristiano|2018
Propaganda|Jorge & Mateus|2018
Liberdade Provisória|Henrique & Juliano|2020
Vidinha de Balada|Henrique & Juliano|2017
Homem de Família|Gusttavo Lima|2016
Nosso Quadro|Ana Castela|2023
Pipoco|Ana Castela|2022
Leão|Marília Mendonça|2022
Batom de Cereja|Israel & Rodolffo|2021
Arranhão|Henrique & Juliano|2021
Zé da Recaída|Gusttavo Lima|2018
Milu|Gusttavo Lima|2019
Cobaia|Lauana Prado|2018
Escrito nas Estrelas|Lauana Prado|2023
Loka|Simone & Simaria|2017
Regime Fechado|Simone & Simaria|2016
Quando o Mel É Bom|Simone & Simaria|2015
Atrasadinha|Felipe Araújo|2018
Erro Gostoso|Simone Mendes|2023
Dois Tristes|Simone Mendes|2023
Todo Mundo Vai Sofrer|Marília Mendonça|2019
De Quem É a Culpa?|Marília Mendonça|2017
Seu Polícia|Zé Neto & Cristiano|2016
Status Que Eu Não Queria|Zé Neto & Cristiano|2018
Oi Balde|Zé Neto & Cristiano|2022
Cem Mil|Gusttavo Lima|2018
Acordando o Prédio|Luan Santana|2017
Morena|Luan Santana|2021
Meio Termo|Luan Santana|2023
Terra Sem CEP|Jorge & Mateus|2018
Trincadinho|Jorge & Mateus|2017
Contrato|Jorge & Mateus|2017
Bebi Liguei|Marília Mendonça|2019
Solteiro Não Trai|Gustavo Mioto|2018
Impressionando os Anjos|Gustavo Mioto|2017
Com ou Sem Mim|Gustavo Mioto|2020
Barulho do Foguete|Zé Neto & Cristiano|2019
Vou Ter Que Superar|Matheus & Kauan|2019
Ao Vivo e a Cores|Matheus & Kauan|2018
Quarta Cadeira|Matheus & Kauan|2019
Te Assumi pro Brasil|Matheus & Kauan|2016
Litrão|Matheus & Kauan|2020
Vai Lá em Casa Hoje|George Henrique & Rodrigo|2021
Facas|Diego & Victor Hugo|2020
Infarto|Diego & Victor Hugo|2018
Solteiro Forçado|Ana Castela|2023
Termina Comigo Antes|Gusttavo Lima|2022
Haverá Sinais|Jorge & Mateus|2023
Anestesiado|Murilo Huff|2022
Dois Enganados|Murilo Huff|2019
Deixa Eu|Murilo Huff|2021
`),
    lista('rocknac', `
Tempo Perdido|Legião Urbana|1986
Pais e Filhos|Legião Urbana|1989
Eduardo e Mônica|Legião Urbana|1986
Faroeste Caboclo|Legião Urbana|1987
Que País É Este|Legião Urbana|1987
Será|Legião Urbana|1985
Exagerado|Cazuza|1985
O Tempo Não Para|Cazuza|1988
Codinome Beija-Flor|Cazuza|1985
Bete Balanço|Barão Vermelho|1984
Por Você|Barão Vermelho|1998
Pro Dia Nascer Feliz|Barão Vermelho|1983
Epitáfio|Titãs|2001
Flores|Titãs|1989
Sonífera Ilha|Titãs|1984
Enquanto Houver Sol|Titãs|2003
Meu Erro|Os Paralamas do Sucesso|1984
Óculos|Os Paralamas do Sucesso|1984
Lanterna dos Afogados|Os Paralamas do Sucesso|1989
Aonde Quer Que Eu Vá|Os Paralamas do Sucesso|1999
Olhar 43|RPM|1985
Rádio Pirata|RPM|1985
Você Não Soube Me Amar|Blitz|1982
Inútil|Ultraje a Rigor|1985
Nós Vamos Invadir Sua Praia|Ultraje a Rigor|1985
Infinita Highway|Engenheiros do Hawaii|1987
Era um Garoto Que Como Eu Amava os Beatles e os Rolling Stones|Engenheiros do Hawaii|1990
Primeiros Erros|Kiko Zambianchi|1985
À Sua Maneira|Capital Inicial|2002
Natasha|Capital Inicial|2000
Música Urbana|Capital Inicial|1986
Mulher de Fases|Raimundos|1999
Me Lambe|Raimundos|1999
Anna Júlia|Los Hermanos|1999
Zóio de Lula|Charlie Brown Jr.|1999
Proibida pra Mim|Charlie Brown Jr.|1997
Só os Loucos Sabem|Charlie Brown Jr.|2009
Céu Azul|Charlie Brown Jr.|2011
Pelados em Santos|Mamonas Assassinas|1995
Robocop Gay|Mamonas Assassinas|1995
Vira-Vira|Mamonas Assassinas|1995
Equalize|Pitty|2003
Me Adora|Pitty|2009
Máscara|Pitty|2003
Razões e Emoções|NX Zero|2006
Admirável Chip Novo|Pitty|2003
Pescador de Ilusões|O Rappa|1996
Anjos (Pra Quem Tem Fé)|O Rappa|2013
Minha Alma (A Paz Que Eu Não Quero)|O Rappa|1999
Malandragem|Cássia Eller|1994
O Segundo Sol|Cássia Eller|1999
Metamorfose Ambulante|Raul Seixas|1973
Maluco Beleza|Raul Seixas|1977
Gita|Raul Seixas|1974
Cowboy Fora da Lei|Raul Seixas|1987
Ovelha Negra|Rita Lee|1975
Índios|Legião Urbana|1986
Ideologia|Cazuza|1988
Brasil|Cazuza|1988
Maior Abandonado|Barão Vermelho|1984
Polícia|Titãs|1986
Marvin|Titãs|1984
Comida|Titãs|1987
Vital e Sua Moto|Os Paralamas do Sucesso|1983
Alagados|Os Paralamas do Sucesso|1986
Louras Geladas|RPM|1985
Ciúme|Ultraje a Rigor|1985
Somos Quem Podemos Ser|Engenheiros do Hawaii|1988
Independência|Capital Inicial|1987
Toda Forma de Poder|Engenheiros do Hawaii|1986
Até Quando Esperar|Plebe Rude|1985
Núcleo Base|Ira!|1985
Envelheço na Cidade|Ira!|1986
Eu Quero Sempre Mais|Ira!|1996
Tô Cansado|Titãs|1986
Camila, Camila|Nenhum de Nós|1987
Astronauta de Mármore|Nenhum de Nós|1989
Fátima|Capital Inicial|1986
Lugar Nenhum|Titãs|1987
Eu Não Matei Joana D'Arc|Camisa de Vênus|1984
Simca Chambord|Camisa de Vênus|1986
Menina Veneno|Ritchie|1983
Romance Ideal|Os Paralamas do Sucesso|1984
A Mais Pedida|Raimundos|1999
Eu Quero Ver o Oco|Raimundos|1996
O Vento|Los Hermanos|2005
Último Romance|Los Hermanos|2003
Papo Reto|Charlie Brown Jr.|2002
Na Sua Estante|Pitty|2005
Cedo ou Tarde|NX Zero|2008
Pela Última Vez|NX Zero|2008
Levo Comigo|Restart|2010
Um Minuto para o Fim do Mundo|CPM 22|2005
Regina Let's Go|CPM 22|2001
Me Deixa|O Rappa|1999
Rodo Cotidiano|O Rappa|2003
Casa no Campo|Elis Regina|1972
Ando Meio Desligado|Os Mutantes|1970
A Minha Menina|Os Mutantes|1968
Agora Só Falta Você|Rita Lee|1975
Maracatu Atômico|Chico Science & Nação Zumbi|1996
A Praieira|Chico Science & Nação Zumbi|1994
Dias Atrás|CPM 22|2002
Hoje|Camisa de Vênus|1984
Vento Ventania|Biquini Cavadão|1991
Tédio|Biquini Cavadão|1985
Mundo Animal|Mamonas Assassinas|1995
Te Levar Daqui|Charlie Brown Jr.|1999
Não Sei Viver Sem Ter Você|CPM 22|2002
`),
    lista('popnac', `
Pintura Íntima|Kid Abelha|1983
Como Eu Quero|Kid Abelha|1984
Lágrimas e Chuva|Kid Abelha|1985
Nada Sei|Kid Abelha|2002
Whisky a Go Go|Roupa Nova|1984
Dona|Roupa Nova|1985
Garota Nacional|Skank|1996
Vou Deixar|Skank|2003
Jackie Tequila|Skank|1994
Resposta|Skank|1998
Sutilmente|Skank|2008
Fácil|Jota Quest|1998
Só Hoje|Jota Quest|2002
Dias Melhores|Jota Quest|2000
Na Moral|Jota Quest|2002
Lança Perfume|Rita Lee|1980
Amor e Sexo|Rita Lee|2003
O Descobridor dos Sete Mares|Tim Maia|1983
Não Quero Dinheiro|Tim Maia|1971
Gostava Tanto de Você|Tim Maia|1973
Me Dê Motivo|Tim Maia|1983
Vamos Fugir|Skank|2004
Velha Infância|Tribalistas|2002
Já Sei Namorar|Tribalistas|2002
Amor I Love You|Marisa Monte|2000
Ainda Bem|Marisa Monte|2011
Trem-Bala|Ana Vilela|2017
Dona de Mim|IZA|2018
Como uma Onda|Lulu Santos|1983
Tempos Modernos|Lulu Santos|1982
Um Certo Alguém|Lulu Santos|1983
Apenas Mais uma de Amor|Lulu Santos|1992
Fullgás|Marina Lima|1984
À Francesa|Marina Lima|1989
Garganta|Ana Carolina|1999
Quem de Nós Dois|Ana Carolina|2001
É Isso Aí|Ana Carolina|2005
Mania de Você|Rita Lee|1979
Amanhã É 23|Kid Abelha|1987
Grand' Hotel|Kid Abelha|1991
Te Ver|Skank|1994
É uma Partida de Futebol|Skank|1996
Dois Rios|Skank|2003
Encontrar Alguém|Jota Quest|1996
O Sol|Jota Quest|2005
Amor Maior|Jota Quest|2003
Anjo|Roupa Nova|1983
Volta pra Mim|Roupa Nova|1987
Azul da Cor do Mar|Tim Maia|1970
Primavera|Tim Maia|1970
Do Leme ao Pontal|Tim Maia|1986
Não Vá Embora|Marisa Monte|2000
Beija Eu|Marisa Monte|1991
Doce Vampiro|Rita Lee|1979
Baila Comigo|Rita Lee|1980
Uma Noite e 1/2|Marina Lima|1987
Toda Forma de Amor|Lulu Santos|1988
Assim Caminha a Humanidade|Lulu Santos|1994
Burguesinha|Seu Jorge|2007
Amiga da Minha Mulher|Seu Jorge|2011
Mina do Condomínio|Seu Jorge|2007
Ai, Ai, Ai...|Vanessa da Mata|2004
Não Me Deixe Só|Vanessa da Mata|2002
Na Rua, na Chuva, na Fazenda|Hyldon|1975
Pensando em Você|Paulinho Moska|2004
Fogo e Gasolina|Roberta Sá|2012
A Lenda|Sandy & Junior|1999
Vamo Pulá!|Sandy & Junior|1999
Quando Você Passa|Sandy & Junior|2001
Inesquecível|Sandy & Junior|1997
Imortal|Sandy & Junior|1999
Ragatanga|Rouge|2002
Não Dá pra Resistir|Rouge|2002
Amores Imperfeitos|Skank|2003
Festa no Apê|Latino|2004
Pesadão|IZA|2017
Amei Te Ver|Tiago Iorc|2015
Dia Especial|Tiago Iorc|2011
Trevo (Tu)|Anavitória|2016
Agora Eu Quero Ir|Anavitória|2016
Zero|Liniker|2015
Você Me Encantou Demais|Natiruts|2005
K.O.|Pabllo Vittar|2017
Corpo Sensual|Pabllo Vittar|2017
Cheia de Charme|Guilherme Arantes|1985
Meu Mundo e Nada Mais|Guilherme Arantes|1976
Planeta Água|Guilherme Arantes|1981
Linda Demais|Roupa Nova|1985
A Noite|Tiê|2014
Penhasco|Luísa Sonza|2021
Chico|Luísa Sonza|2023
`),
    lista('mpb', `
Garota de Ipanema|Vinicius de Moraes|1963
Águas de Março|Elis Regina|1974
Como Nossos Pais|Elis Regina|1976
O Bêbado e a Equilibrista|Elis Regina|1979
Construção|Chico Buarque|1971
Cotidiano|Chico Buarque|1971
João e Maria|Chico Buarque|1977
A Banda|Chico Buarque|1966
Roda Viva|Chico Buarque|1968
Sozinho|Caetano Veloso|1998
Você É Linda|Caetano Veloso|1983
Leãozinho|Caetano Veloso|1977
Alegria, Alegria|Caetano Veloso|1967
Sampa|Caetano Veloso|1978
Aquele Abraço|Gilberto Gil|1969
Andar com Fé|Gilberto Gil|1982
Não Chore Mais|Gilberto Gil|1979
Oceano|Djavan|1989
Flor de Lis|Djavan|1976
Eu Te Devoro|Djavan|1998
Se...|Djavan|1992
Samurai|Djavan|1982
Anunciação|Alceu Valença|1983
La Belle de Jour|Alceu Valença|1991
Tropicana|Alceu Valença|1982
Frevo Mulher|Zé Ramalho|1979
Chão de Giz|Zé Ramalho|1978
Admirável Gado Novo|Zé Ramalho|1979
Avôhai|Zé Ramalho|1978
Dia Branco|Geraldo Azevedo|1981
Canção da América|Milton Nascimento|1980
Maria, Maria|Milton Nascimento|1978
Coração de Estudante|Milton Nascimento|1983
Travessia|Milton Nascimento|1967
Mas Que Nada|Jorge Ben Jor|1963
País Tropical|Jorge Ben Jor|1969
Taj Mahal|Jorge Ben Jor|1972
W/Brasil|Jorge Ben Jor|1991
Aquarela|Toquinho|1983
Tarde em Itapoã|Toquinho|1971
Explode Coração|Maria Bethânia|1978
Reconvexo|Maria Bethânia|1989
Baby|Gal Costa|1969
Festa do Interior|Gal Costa|1981
Borbulhas de Amor|Fagner|1991
Sangue Latino|Secos & Molhados|1973
O Vira|Secos & Molhados|1973
Homem com H|Ney Matogrosso|1981
Vambora|Adriana Calcanhotto|1998
Devolva-me|Adriana Calcanhotto|2000
À Primeira Vista|Chico César|1995
Mama África|Chico César|1995
Catedral|Zélia Duncan|1994
Todo Azul do Mar|14 Bis|1983
Chega de Saudade|João Gilberto|1959
Desafinado|João Gilberto|1959
Samba de Uma Nota Só|João Gilberto|1960
Corcovado|Nara Leão|1971
O Barquinho|Nara Leão|1961
Eu Sei Que Vou Te Amar|Vinicius de Moraes|1958
Drão|Gilberto Gil|1982
Realce|Gilberto Gil|1979
Palco|Gilberto Gil|1981
Lilás|Djavan|1984
Meu Bem Querer|Djavan|1980
Fato Consumado|Djavan|1975
Madalena|Elis Regina|1971
Upa, Neguinho|Elis Regina|1966
Apesar de Você|Chico Buarque|1970
Vai Passar|Chico Buarque|1984
O Que Será (À Flor da Terra)|Chico Buarque|1976
Clube da Esquina Nº 2|Milton Nascimento|1972
Nos Bailes da Vida|Milton Nascimento|1981
Táxi Lunar|Geraldo Azevedo|1979
Dona da Minha Cabeça|Geraldo Azevedo|1986
Coração Bobo|Alceu Valença|1980
Paralelas|Belchior|1977
Apenas um Rapaz Latino-Americano|Belchior|1976
Sujeito de Sorte|Belchior|1976
Medo de Avião|Belchior|1979
Um Girassol da Cor do Seu Cabelo|Lô Borges|1972
O Trem Azul|Lô Borges|1972
Linda Juventude|14 Bis|1982
Espanhola|Flávio Venturini|1986
Noites com Sol|Flávio Venturini|1994
Maracangalha|Dorival Caymmi|1956
O Que É Que a Baiana Tem?|Carmen Miranda|1939
Meu Bem, Meu Mal|Gal Costa|1981
Chuva de Prata|Gal Costa|1984
Vaca Profana|Gal Costa|1984
Começar de Novo|Ivan Lins|1979
Vitoriosa|Ivan Lins|1986
Nada Será Como Antes|Milton Nascimento|1972
Paciência|Lenine|1999
Hoje Eu Quero Sair Só|Lenine|1997
Lenha|Zeca Baleiro|1999
Flor da Pele|Zeca Baleiro|1997
Shimbalaiê|Maria Gadú|2009
Espatódea|Nando Reis|2006
Por Onde Andei|Nando Reis|2004
Relicário|Nando Reis|2000
Pra Você Guardei o Amor|Nando Reis|2009
Encontros e Despedidas|Maria Rita|2003
Cara Valente|Maria Rita|2003
Cheiro de Amor|Maria Bethânia|1979
Negue|Maria Bethânia|1978
Simples Carinho|Ângela Rô Rô|1982
Amor, Meu Grande Amor|Ângela Rô Rô|1979
Bandolins|Oswaldo Montenegro|1979
Lua e Flor|Oswaldo Montenegro|1987
Velha Roupa Colorida|Belchior|1976
Nuvem Passageira|Hermes Aquino|1976
Preta Pretinha|Novos Baianos|1972
A Menina Dança|Novos Baianos|1972
Besta É Tu|Novos Baianos|1972
Wave|Antônio Carlos Jobim|1967
`),
    lista('romnac', `
Detalhes|Roberto Carlos|1971
Como É Grande o Meu Amor por Você|Roberto Carlos|1967
Emoções|Roberto Carlos|1981
Esse Cara Sou Eu|Roberto Carlos|2012
Amada Amante|Roberto Carlos|1971
Quero Que Vá Tudo pro Inferno|Roberto Carlos|1965
As Curvas da Estrada de Santos|Roberto Carlos|1969
Jesus Cristo|Roberto Carlos|1970
Café da Manhã|Roberto Carlos|1978
Fogo e Paixão|Wando|1985
Moça|Wando|1975
Garçom|Reginaldo Rossi|1987
Em Plena Lua de Mel|Reginaldo Rossi|1981
Sandra Rosa Madalena|Sidney Magal|1978
Meu Sangue Ferve por Você|Sidney Magal|1977
Eu Não Sou Cachorro, Não|Waldick Soriano|1972
Tortura de Amor|Waldick Soriano|1974
Alma Gêmea|Fábio Jr.|1994
Caça e Caçador|Fábio Jr.|1988
Pai|Fábio Jr.|1979
Festa de Arromba|Erasmo Carlos|1965
Minha Fama de Mau|Erasmo Carlos|1964
Mulher|Erasmo Carlos|1981
Pare o Casamento|Wanderléa|1966
Prova de Fogo|Wanderléa|1967
O Bom|Eduardo Araújo|1967
Ritmo da Chuva|Demétrius|1964
Estúpido Cupido|Celly Campello|1959
Banho de Lua|Celly Campello|1960
Feche os Olhos|Renato e Seus Blue Caps|1965
Menina Linda|Renato e Seus Blue Caps|1965
Doce de Coco|Wanderley Cardoso|1966
Coração de Papel|Sérgio Reis|1967
A Praça|Ronnie Von|1967
Meu Bem|Ronnie Von|1966
Tenho|Sidney Magal|1979
Cadê Você|Odair José|1973
Eu Vou Tirar Você Desse Lugar|Odair José|1972
Você É Doida Demais|Lindomar Castilho|1974
Farofa-fá|Mauro Celso|1975
Sonho de Ícaro|Biafra|1984
Leão Ferido|Biafra|1981
Não Se Vá|Jane & Herondy|1976
Deslizes|Fagner|1987
Amor Perfeito|Roberto Carlos|1986
O Amor e o Poder|Rosana|1987
Deixa Eu Te Amar|Agepê|1984
Nem um Toque|Rosana|1986
`),
    lista('samba', `
Deixa a Vida Me Levar|Zeca Pagodinho|2002
Verdade|Zeca Pagodinho|1996
Vai Vadiar|Zeca Pagodinho|1998
Trem das Onze|Demônios da Garoa|1964
Saudosa Maloca|Demônios da Garoa|1955
Não Deixe o Samba Morrer|Alcione|1975
Você Me Vira a Cabeça|Alcione|2001
O Show Tem Que Continuar|Fundo de Quintal|1988
Coisinha do Pai|Beth Carvalho|1979
Vou Festejar|Beth Carvalho|1978
Andança|Beth Carvalho|1968
Canta Canta, Minha Gente|Martinho da Vila|1974
Mulheres|Martinho da Vila|1995
Conto de Areia|Clara Nunes|1974
O Mar Serenou|Clara Nunes|1975
As Rosas Não Falam|Cartola|1976
Preciso Me Encontrar|Cartola|1976
Foi um Rio Que Passou em Minha Vida|Paulinho da Viola|1970
Aquarela Brasileira|Martinho da Vila|1975
Camarão Que Dorme a Onda Leva|Zeca Pagodinho|1986
Alguém Me Avisou|Dona Ivone Lara|1981
Sonho Meu|Dona Ivone Lara|1978
Ilu Ayê|Clara Nunes|1972
Samba do Arnesto|Demônios da Garoa|1955
O Sol Nascerá|Cartola|1974
Timoneiro|Paulinho da Viola|1996
Pecado Capital|Paulinho da Viola|1975
Maneiras|Zeca Pagodinho|1987
Coração em Desalinho|Zeca Pagodinho|1986
A Amizade|Fundo de Quintal|1990
Lucidez|Jorge Aragão|1991
Identidade|Jorge Aragão|1992
Eu e Você Sempre|Jorge Aragão|2000
Malandro|Jorge Aragão|1976
Sorriso Aberto|Jovelina Pérola Negra|1988
Malandragem Dá um Tempo|Bezerra da Silva|1986
Bicho Feroz|Bezerra da Silva|1985
A Semente|Bezerra da Silva|1987
Moro Onde Não Mora Ninguém|Agepê|1975
Meu Ébano|Alcione|2005
O Surdo|Alcione|1975
Casa de Bamba|Martinho da Vila|1969
Madalena do Jucu|Martinho da Vila|1989
Tristeza|Jair Rodrigues|1966
Deixa Isso pra Lá|Jair Rodrigues|1964
Tristeza Pé no Chão|Clara Nunes|1973
Minha Missão|João Nogueira|1981
Espelho|João Nogueira|1977
Poder da Criação|João Nogueira|1980
1800 Colinas|Beth Carvalho|1974
Conselho|Almir Guineto|1986
Caxambu|Almir Guineto|1986
Mel na Boca|Almir Guineto|1986
Com Que Roupa?|Noel Rosa|1930
Meu Lugar|Arlindo Cruz|2007
O Bem|Arlindo Cruz|2011
Ex-Amor|Martinho da Vila|1981
Esperanças Perdidas|Os Originais do Samba|1972
Tragédia no Fundo do Mar|Os Originais do Samba|1974
Do Lado Direito da Rua Direita|Os Originais do Samba|1972
Nem Ouro Nem Prata|Ruy Maurity|1976
A Voz do Morro|Zé Keti|1955
Máscara Negra|Zé Keti|1967
Retalhos de Cetim|Benito Di Paula|1973
Charlie Brown|Benito Di Paula|1974
Mulher Brasileira|Benito Di Paula|1975
Na Aba|Martinho da Vila|1984
Tiro ao Álvaro|Elis Regina|1980
`),
    lista('pagode', `
Cheia de Manias|Raça Negra|1992
É Tarde Demais|Raça Negra|1995
Cigana|Raça Negra|1991
Que Se Chama Amor|Só Pra Contrariar|1993
Essa Tal Liberdade|Só Pra Contrariar|1994
Depois do Prazer|Só Pra Contrariar|1997
Mineirinho|Só Pra Contrariar|1997
Telegrama|Exaltasamba|1998
Me Apaixonei pela Pessoa Errada|Exaltasamba|1998
Tá Vendo Aquela Lua|Exaltasamba|2010
Tua Boca|Belo|2000
Reinventar|Belo|2006
Temporal|Art Popular|1996
Caraca, Muleke!|Thiaguinho|2013
Ousadia e Alegria|Thiaguinho|2012
Deixa Acontecer|Grupo Revelação|2002
Coração Radiante|Grupo Revelação|2002
Meu Querubim|Os Travessos|1998
Maravilha|Raça Negra|1994
Jeito Felino|Raça Negra|1993
Livre pra Voar|Exaltasamba|2007
Valeu|Exaltasamba|2008
Desejo de Amar|Eliana de Lima|1991
Recado à Minha Amada|Katinguelê|1996
Inaraí|Katinguelê|1996
No Compasso do Criador|Katinguelê|1997
Marrom Bombom|Os Morenos|1994
Cohab City|Negritude Junior|1995
Tanajura|Negritude Junior|1997
Conto de Fadas|Negritude Junior|1995
Pimpolho|Art Popular|1996
Valeu Demais|Art Popular|1993
Agamamou|Art Popular|2000
Desliga e Vem|Exaltasamba|2001
Perfume|Belo|2006
Antes de Dizer Adeus|Soweto|1999
Refém do Coração|Soweto|1997
Tudo Fica Blue|Soweto|1999
Tô Te Filmando (Sorria)|Os Travessos|2000
Adivinha|Os Travessos|1997
Dança da Vassoura|Molejo|1998
Cilada|Molejo|1996
Brincadeira de Criança|Molejo|1997
Paparico|Molejo|1993
Buquê de Flores|Thiaguinho|2012
Simples Desejo|Thiaguinho|2012
Deixa Alagar|Grupo Revelação|2009
Preciso Te Amar|Grupo Revelação|2001
Tá Escrito|Grupo Revelação|2009
Fulminante|Mumuzinho|2015
Eu Mereço Ser Feliz|Mumuzinho|2016
Pirata e Tesouro|Ferrugem|2018
Pra Você Acreditar|Ferrugem|2018
Domingo|Só Pra Contrariar|1993
Interfone|Só Pra Contrariar|1996
Sai da Minha Aba|Só Pra Contrariar|1999
Até Que Durou|Péricles|2017
Melhor Eu Ir|Péricles|2013
Falta Você|Thiaguinho|2017
Lancinho|Turma do Pagode|2011
Camisa 10|Turma do Pagode|2010
Assim Você Mata o Papai|Sorriso Maroto|2012
Ainda Gosto de Você|Sorriso Maroto|2002
Insegurança|Pixote|2005
Mande um Sinal|Pixote|2005
Brilho de Cristal|Pixote|1999
Nem de Graça|Pixote|2011
Gamei|Exaltasamba|1997
Lapada Dela|Menos É Mais|2022
`),
    lista('axe', `
Lepo Lepo|Psirico|2013
Festa|Ivete Sangalo|2001
Sorte Grande|Ivete Sangalo|2003
Quando a Chuva Passar|Ivete Sangalo|2005
Eva|Banda Eva|1997
Arerê|Banda Eva|1997
Beleza Rara|Banda Eva|1996
O Canto da Cidade|Daniela Mercury|1992
Swing da Cor|Daniela Mercury|1991
Faraó, Divindade do Egito|Margareth Menezes|1987
Prefixo de Verão|Banda Mel|1990
Baianidade Nagô|Banda Mel|1991
Praieiro|Jammil e Uma Noites|2000
Milla|Netinho|1996
Ralando o Tchan|É o Tchan|1997
Dança da Cordinha|É o Tchan|1996
Xibom Bombom|As Meninas|1999
Diga Que Valeu|Chiclete com Banana|1998
Dançando|Ivete Sangalo|2012
Dandalunda|Margareth Menezes|2001
Abalou|Ivete Sangalo|2005
Acelera Aê|Ivete Sangalo|2010
Céu da Boca|Ivete Sangalo|2006
Alô Paixão|Banda Eva|1995
Levada Louca|Banda Eva|1997
Rapunzel|Daniela Mercury|1996
Nobre Vagabundo|Daniela Mercury|1996
Largadinho|Claudia Leitte|2012
Bola de Sabão|Babado Novo|2003
Cai Fora|Babado Novo|2003
Caranguejo|Babado Novo|2004
Fricote|Luiz Caldas|1985
Haja Amor|Luiz Caldas|1987
Tieta|Luiz Caldas|1989
Selva Branca|Chiclete com Banana|1994
Cara Caramba, Sou Camaleão|Chiclete com Banana|1992
Não Vou Chorar|Chiclete com Banana|2000
100% Você|Chiclete com Banana|2003
A Nova Loira do Tchan|É o Tchan|1997
Ariga Tchan|É o Tchan|1998
Dança do Bumbum|É o Tchan|1996
Vem, Meu Amor|Olodum|1992
Rosa|Olodum|1994
Requebra|Olodum|1993
Alegria Geral|Olodum|1993
Canto ao Pescador|Olodum|1991
Beijo na Boca|Banda Beijo|1992
Barracos|Netinho|1993
Preciso de Você|Netinho|1997
Água Mineral|Timbalada|1994
Beija-Flor|Timbalada|1993
Margarida Perfumada|Timbalada|1996
Mimar Você|Timbalada|1998
Onda Onda (Olha a Onda)|Tchakabum|1998
Dança da Mãozinha|Tchakabum|1999
Uma Bomba|Braga Boys|2000
Dança do Vampiro|Asa de Águia|2000
Quebra Aê|Asa de Águia|2001
Não Tem Lua|Asa de Águia|1997
Leva Eu|Asa de Águia|1995
Xô Satanás|Asa de Águia|1997
Ê Saudade|Jammil e Uma Noites|2005
Tchau, I Have to Go Now|Jammil e Uma Noites|2004
Rebolation|Parangolé|2009
Tchubirabirom|Parangolé|2011
Crença e Fé|Banda Mel|1990
Vai Sacudir, Vai Abalar|Cheiro de Amor|1998
Quixabeira|Cheiro de Amor|1992
Ficar com Você|Cheiro de Amor|1997
Liberar Geral|Terra Samba|1997
Carrinho de Mão|Terra Samba|1997
Elegibô|Margareth Menezes|1988
Maimbê Dandá|Daniela Mercury|2004
Cadê Dalila|Ivete Sangalo|2009
`),
    lista('forro', `
Esperando na Janela|Gilberto Gil|2000
Asa Branca|Luiz Gonzaga|1947
O Xote das Meninas|Luiz Gonzaga|1953
Eu Só Quero um Xodó|Dominguinhos|1973
Espumas ao Vento|Fagner|1997
Qui Nem Jiló|Luiz Gonzaga|1950
Baião|Luiz Gonzaga|1949
Pagode Russo|Luiz Gonzaga|1984
Olha pro Céu|Luiz Gonzaga|1951
Isso Aqui Tá Bom Demais|Dominguinhos|1985
De Volta pro Aconchego|Elba Ramalho|1985
Bate Coração|Elba Ramalho|1982
Banho de Cheiro|Elba Ramalho|1983
Ai Que Saudade d'Ocê|Elba Ramalho|1995
Xote dos Milagres|Falamansa|2000
Xote da Alegria|Falamansa|2000
Rindo à Toa|Falamansa|2001
Asas|Falamansa|2000
Colo de Menina|Rastapé|2000
Beijo Roubado|Rastapé|2002
Severina Xique-Xique|Genival Lacerda|1975
Radinho de Pilha|Genival Lacerda|1979
Mate o Véio|Genival Lacerda|1975
Chiclete com Banana|Jackson do Pandeiro|1959
Sebastiana|Jackson do Pandeiro|1953
O Canto da Ema|Jackson do Pandeiro|1956
Feira de Mangaio|Sivuca|1977
Forró no Escuro|Luiz Gonzaga|1958
Procurando Tu|Trio Nordestino|1970
Na Emenda|Trio Nordestino|1978
Chupando Gelo|Trio Nordestino|1978
Forró do Xenhenhém|Elba Ramalho|1996
Meu Vaqueiro, Meu Peão|Mastruz com Leite|1993
Saga de um Vaqueiro|Mastruz com Leite|1995
Seis Cordas|Mastruz com Leite|1996
Tatuagem|Mastruz com Leite|1996
Anjo Querubim|Petrúcio Amorim|1997
Você Não Vale Nada|Calcinha Preta|2007
Mágica|Calcinha Preta|2006
Louca por Ti|Calcinha Preta|2004
Correndo Atrás de Mim|Aviões do Forró|2009
Morango do Nordeste|Lairton e Seus Teclados|1999
Minha Mulher Não Deixa Não|Reginho|2010
Porque Homem Não Chora|Pablo|2014
A Lua Me Traiu|Banda Calypso|2005
Dançando Calypso|Banda Calypso|2000
Acelerou|Banda Calypso|2008
Filho do Mato|Saia Rodada|2017
Recairei|Os Barões da Pisadinha|2020
Basta Você Me Ligar|Os Barões da Pisadinha|2020
Tá Rocheda|Os Barões da Pisadinha|2019
Meu Pedaço de Pecado|João Gomes|2021
Dengo|João Gomes|2022
Se For Amor|João Gomes|2021
Letícia|Zé Vaqueiro|2020
Volta Comigo BB|Zé Vaqueiro|2021
Meia Noite (Você Tem Meu WhatsApp)|Tarcísio do Acordeon|2020
Camarote|Wesley Safadão|2014
Ar Condicionado no 15|Wesley Safadão|2017
Coração Machucado|Wesley Safadão|2015
A Vida do Viajante|Luiz Gonzaga|1953
`),
    lista('reggaerap', `
Onde Você Mora?|Cidade Negra|1994
A Estrada|Cidade Negra|1998
Firmamento|Cidade Negra|1994
Girassol|Cidade Negra|2002
Pensamento|Cidade Negra|1994
Liberdade pra Dentro da Cabeça|Natiruts|1997
Presente de um Beija-Flor|Natiruts|1997
Sorri, Sou Rei|Natiruts|2012
Andei Só|Natiruts|2005
Regueiros Guerreiros|Tribo de Jah|1996
Uma Onda Que Passou|Tribo de Jah|1999
Com Certeza|Planta & Raiz|2002
Desenho de Deus|Armandinho|2006
Semente|Armandinho|2006
Ursinho de Dormir|Armandinho|2004
Um Anjo do Céu|Maskavo|2000
2345meia78|Gabriel O Pensador|1997
Cachimbo da Paz|Gabriel O Pensador|1997
Até Quando?|Gabriel O Pensador|2001
Lôraburra|Gabriel O Pensador|1993
Negro Drama|Racionais MC's|2002
Vida Loka, Pt. 2|Racionais MC's|2002
Diário de um Detento|Racionais MC's|1997
Qual É?|Marcelo D2|2003
Desabafo|Marcelo D2|2008
À Procura da Batida Perfeita|Marcelo D2|2003
Levanta e Anda|Emicida|2013
Passarinhos|Emicida|2015
Não Existe Amor em SP|Criolo|2011
Dias de Luta, Dias de Glória|Charlie Brown Jr.|2005
Vagalumes|Pollo|2012
Cobertor|Projota|2014
O Homem Que Não Tinha Nada|Projota|2014
Rap do Silva|MC Bob Rum|1996
Poesia Acústica #1|Pineapple StormTv|2017
Fim de Semana no Parque|Racionais MC's|1993
Convoque Seu Buda|Criolo|2014
Mun Rá|Sabotage|2000
Rap É Compromisso|Sabotage|2000
`),
    lista('funk', `
Rap das Armas|Cidinho & Doca|1995
Garota Nota 100|MC Marcinho|1998
Glamurosa|MC Marcinho|2002
Princesa|MC Marcinho|1998
Nosso Sonho|Claudinho & Buchecha|1996
Só Love|Claudinho & Buchecha|1998
Quero Te Encontrar|Claudinho & Buchecha|1997
Fico Assim Sem Você|Claudinho & Buchecha|2002
Conquista|Claudinho & Buchecha|1996
Coisa Boa|Gloria Groove|2019
O Baile Todo|Bonde do Tigrão|2001
Ela Só Pensa em Beijar|MC Leozinho|2006
Adoleta|Kelly Key|2003
Baba|Kelly Key|2001
Cachorrinho|Kelly Key|2001
Um Morto Muito Louco|Jack & Chocolate|2001
Bum Bum Tam Tam|MC Fioti|2017
Olha a Explosão|MC Kevinho|2016
O Grave Bater|MC Kevinho|2017
Baile de Favela|MC João|2015
Cheguei|Ludmilla|2016
Fala Mal de Mim|Ludmilla|2012
Bang|Anitta|2015
Envolver|Anitta|2021
Na Batida|Anitta|2014
Meiga e Abusada|Anitta|2012
Amor de Verdade|MC Kekel|2017
Namorar pra Quê?|MC Kekel|2016
Ela É Top|MC Bola|2012
Plaquê de 100|MC Guimê|2012
País do Futebol|MC Guimê|2013
Parado no Bailão|MC L da Vinte|2018
Vamos pra Gaiola|MC Kevin o Chris|2019
Ela É do Tipo|MC Kevin o Chris|2018
Evoluiu|MC Kevin o Chris|2019
Rap do Solitário|MC Marcinho|1995
`),
    lista('rockcl', `
Bohemian Rhapsody|Queen|1975
We Will Rock You|Queen|1977
Another One Bites the Dust|Queen|1980
I Want to Break Free|Queen|1984
Don't Stop Me Now|Queen|1978
Hey Jude|The Beatles|1968
Let It Be|The Beatles|1970
Yesterday|The Beatles|1965
Here Comes the Sun|The Beatles|1969
Twist and Shout|The Beatles|1963
(I Can't Get No) Satisfaction|The Rolling Stones|1965
Start Me Up|The Rolling Stones|1981
Stairway to Heaven|Led Zeppelin|1971
Smoke on the Water|Deep Purple|1972
Another Brick in the Wall, Pt. 2|Pink Floyd|1979
Wish You Were Here|Pink Floyd|1975
Hotel California|Eagles|1976
Highway to Hell|AC/DC|1979
Back in Black|AC/DC|1980
Thunderstruck|AC/DC|1990
Every Breath You Take|The Police|1983
With or Without You|U2|1987
I Still Haven't Found What I'm Looking For|U2|1987
Sweet Child O' Mine|Guns N' Roses|1987
Patience|Guns N' Roses|1988
November Rain|Guns N' Roses|1991
Livin' on a Prayer|Bon Jovi|1986
It's My Life|Bon Jovi|2000
Jump|Van Halen|1984
The Final Countdown|Europe|1986
Enter Sandman|Metallica|1991
Nothing Else Matters|Metallica|1991
Wind of Change|Scorpions|1990
Paint It, Black|The Rolling Stones|1966
Come Together|The Beatles|1969
Help!|The Beatles|1965
Whole Lotta Love|Led Zeppelin|1969
Money|Pink Floyd|1973
Born to Be Wild|Steppenwolf|1968
Light My Fire|The Doors|1967
Riders on the Storm|The Doors|1971
Purple Haze|Jimi Hendrix|1967
Paranoid|Black Sabbath|1970
Iron Man|Black Sabbath|1970
Have You Ever Seen the Rain|Creedence Clearwater Revival|1970
Fortunate Son|Creedence Clearwater Revival|1969
Bad Moon Rising|Creedence Clearwater Revival|1969
Sweet Home Alabama|Lynyrd Skynyrd|1974
Dream On|Aerosmith|1973
Crazy|Aerosmith|1993
Dreams|Fleetwood Mac|1977
Rock and Roll All Nite|KISS|1975
I Was Made for Lovin' You|KISS|1979
Don't Stop Believin'|Journey|1981
Africa|Toto|1982
Hold the Line|Toto|1978
Sultans of Swing|Dire Straits|1978
Money for Nothing|Dire Straits|1985
Walk of Life|Dire Straits|1985
Heroes|David Bowie|1977
Space Oddity|David Bowie|1969
Roxanne|The Police|1978
Message in a Bottle|The Police|1979
Still Loving You|Scorpions|1984
Rock You Like a Hurricane|Scorpions|1984
Fear of the Dark|Iron Maiden|1992
The Trooper|Iron Maiden|1983
Crazy Train|Ozzy Osbourne|1980
Pour Some Sugar on Me|Def Leppard|1987
Should I Stay or Should I Go|The Clash|1982
Blitzkrieg Bop|Ramones|1976
Jailhouse Rock|Elvis Presley|1957
Suspicious Minds|Elvis Presley|1969
Johnny B. Goode|Chuck Berry|1958
Long Tall Sally|Little Richard|1956
Always|Bon Jovi|1994
Welcome to the Jungle|Guns N' Roses|1987
You Give Love a Bad Name|Bon Jovi|1986
Here I Go Again|Whitesnake|1987
La Grange|ZZ Top|1973
Layla|Derek & The Dominos|1970
Tears in Heaven|Eric Clapton|1992
Cocaine|Eric Clapton|1977
Summer of '69|Bryan Adams|1984
Friday I'm in Love|The Cure|1992
Boys Don't Cry|The Cure|1979
I Love Rock 'N Roll|Joan Jett|1981
`),
    lista('rocknovo', `
Smells Like Teen Spirit|Nirvana|1991
Come as You Are|Nirvana|1991
Losing My Religion|R.E.M.|1991
Zombie|The Cranberries|1994
Linger|The Cranberries|1993
Wonderwall|Oasis|1995
Under the Bridge|Red Hot Chili Peppers|1991
Californication|Red Hot Chili Peppers|1999
Creep|Radiohead|1992
Iris|Goo Goo Dolls|1998
All Star|Smash Mouth|1999
In the End|Linkin Park|2000
Numb|Linkin Park|2003
Bring Me to Life|Evanescence|2003
Seven Nation Army|The White Stripes|2003
Mr. Brightside|The Killers|2003
Boulevard of Broken Dreams|Green Day|2004
Clocks|Coldplay|2002
Viva la Vida|Coldplay|2008
Yellow|Coldplay|2000
How You Remind Me|Nickelback|2001
Radioactive|Imagine Dragons|2012
Believer|Imagine Dragons|2017
Lithium|Nirvana|1991
Don't Look Back in Anger|Oasis|1995
Basket Case|Green Day|1994
Wake Me Up When September Ends|Green Day|2004
American Idiot|Green Day|2004
Otherside|Red Hot Chili Peppers|1999
Can't Stop|Red Hot Chili Peppers|2002
Scar Tissue|Red Hot Chili Peppers|1999
Alive|Pearl Jam|1991
Black|Pearl Jam|1991
Last Kiss|Pearl Jam|1999
Everlong|Foo Fighters|1997
The Pretender|Foo Fighters|2007
Best of You|Foo Fighters|2005
Learn to Fly|Foo Fighters|1999
The Kids Aren't Alright|The Offspring|1998
Pretty Fly (For a White Guy)|The Offspring|1998
Self Esteem|The Offspring|1994
All the Small Things|blink-182|1999
I Miss You|blink-182|2003
Fix You|Coldplay|2005
The Scientist|Coldplay|2002
Faint|Linkin Park|2003
Chop Suey!|System of a Down|2001
Toxicity|System of a Down|2001
B.Y.O.B.|System of a Down|2005
Killing in the Name|Rage Against The Machine|1992
Black Hole Sun|Soundgarden|1994
Plush|Stone Temple Pilots|1992
Man in the Box|Alice in Chains|1990
Last Resort|Papa Roach|2000
Song 2|Blur|1997
Bitter Sweet Symphony|The Verve|1997
Last Nite|The Strokes|2001
Reptilia|The Strokes|2003
Do I Wanna Know?|Arctic Monkeys|2013
I Bet You Look Good on the Dancefloor|Arctic Monkeys|2005
Somebody Told Me|The Killers|2004
Take Me Out|Franz Ferdinand|2004
Supermassive Black Hole|Muse|2006
Uprising|Muse|2009
Photograph|Nickelback|2005
What I've Done|Linkin Park|2007
My Immortal|Evanescence|2003
Demons|Imagine Dragons|2012
Misery Business|Paramore|2007
Decode|Paramore|2008
Sk8er Boi|Avril Lavigne|2002
Complicated|Avril Lavigne|2002
Welcome to the Black Parade|My Chemical Romance|2006
Teenagers|My Chemical Romance|2006
Pumped Up Kicks|Foster the People|2010
Sex on Fire|Kings of Leon|2008
Use Somebody|Kings of Leon|2008
Ode to My Family|The Cranberries|1994
Beggin'|Måneskin|2017
Kryptonite|3 Doors Down|2000
Ironic|Alanis Morissette|1995
You Oughta Know|Alanis Morissette|1995
What's Up?|4 Non Blondes|1992
`),
    lista('pop', `
Billie Jean|Michael Jackson|1982
Beat It|Michael Jackson|1982
Thriller|Michael Jackson|1982
Black or White|Michael Jackson|1991
Like a Virgin|Madonna|1984
La Isla Bonita|Madonna|1986
Girls Just Want to Have Fun|Cyndi Lauper|1983
Take on Me|a-ha|1985
Never Gonna Give You Up|Rick Astley|1987
Sweet Dreams (Are Made of This)|Eurythmics|1983
Careless Whisper|George Michael|1984
Time After Time|Cyndi Lauper|1983
I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston|1987
Total Eclipse of the Heart|Bonnie Tyler|1983
Torn|Natalie Imbruglia|1997
...Baby One More Time|Britney Spears|1998
I Want It That Way|Backstreet Boys|1999
Wannabe|Spice Girls|1996
Crazy in Love|Beyoncé|2003
Halo|Beyoncé|2008
Umbrella|Rihanna|2007
Toxic|Britney Spears|2003
Poker Face|Lady Gaga|2008
Bad Romance|Lady Gaga|2009
Viva Forever|Spice Girls|1997
This Love|Maroon 5|2002
Moves Like Jagger|Maroon 5|2011
I'm Yours|Jason Mraz|2008
Someone Like You|Adele|2011
Rolling in the Deep|Adele|2010
Hello|Adele|2015
Firework|Katy Perry|2010
Just the Way You Are|Bruno Mars|2010
Uptown Funk|Mark Ronson|2014
Happy|Pharrell Williams|2013
Shape of You|Ed Sheeran|2017
Perfect|Ed Sheeran|2017
Shallow|Lady Gaga|2018
Blinding Lights|The Weeknd|2019
Levitating|Dua Lipa|2020
Flowers|Miley Cyrus|2023
As It Was|Harry Styles|2022
Watermelon Sugar|Harry Styles|2019
Bad Guy|Billie Eilish|2019
Man in the Mirror|Michael Jackson|1987
Smooth Criminal|Michael Jackson|1987
Material Girl|Madonna|1984
Vogue|Madonna|1990
Purple Rain|Prince|1984
Kiss|Prince|1986
Wake Me Up Before You Go-Go|Wham!|1984
Last Christmas|Wham!|1984
Karma Chameleon|Culture Club|1983
Tainted Love|Soft Cell|1981
Forever Young|Alphaville|1984
Big in Japan|Alphaville|1984
Enjoy the Silence|Depeche Mode|1990
Flashlight|Jessie J|2015
Price Tag|Jessie J|2011
All Night Long (All Night)|Lionel Richie|1983
I Just Called to Say I Love You|Stevie Wonder|1984
In the Air Tonight|Phil Collins|1981
Another Day in Paradise|Phil Collins|1989
Sacrifice|Elton John|1989
Rocket Man|Elton John|1972
Your Song|Elton John|1970
What's Love Got to Do with It|Tina Turner|1984
The Best|Tina Turner|1989
Nothing Compares 2 U|Sinéad O'Connor|1990
Un-Break My Heart|Toni Braxton|1996
Hero|Mariah Carey|1993
All I Want for Christmas Is You|Mariah Carey|1994
Everybody (Backstreet's Back)|Backstreet Boys|1997
Bye Bye Bye|*NSYNC|2000
Genie in a Bottle|Christina Aguilera|1999
Beautiful|Christina Aguilera|2002
Oops!... I Did It Again|Britney Spears|2000
Can't Get You Out of My Head|Kylie Minogue|2001
Single Ladies (Put a Ring on It)|Beyoncé|2008
Diamonds|Rihanna|2012
We Found Love|Rihanna|2011
Don't Stop the Music|Rihanna|2007
Paparazzi|Lady Gaga|2008
I Kissed a Girl|Katy Perry|2008
Roar|Katy Perry|2013
Dark Horse|Katy Perry|2013
Set Fire to the Rain|Adele|2011
Grenade|Bruno Mars|2010
Locked Out of Heaven|Bruno Mars|2012
When I Was Your Man|Bruno Mars|2012
Die with a Smile|Lady Gaga|2024
APT.|ROSÉ|2024
Sorry|Justin Bieber|2015
Love Yourself|Justin Bieber|2015
What Makes You Beautiful|One Direction|2011
Story of My Life|One Direction|2013
Thinking Out Loud|Ed Sheeran|2014
Shake It Off|Taylor Swift|2014
Blank Space|Taylor Swift|2014
Love Story|Taylor Swift|2008
Anti-Hero|Taylor Swift|2022
Wrecking Ball|Miley Cyrus|2013
Party in the U.S.A.|Miley Cyrus|2009
thank u, next|Ariana Grande|2018
7 rings|Ariana Grande|2019
Stay with Me|Sam Smith|2014
All of Me|John Legend|2013
Chandelier|Sia|2014
Cheap Thrills|Sia|2016
Royals|Lorde|2013
Summertime Sadness|Lana Del Rey|2012
Sugar|Maroon 5|2014
Somebody That I Used to Know|Gotye|2011
Call Me Maybe|Carly Rae Jepsen|2011
Havana|Camila Cabello|2017
Señorita|Shawn Mendes|2019
Treat You Better|Shawn Mendes|2016
Don't Start Now|Dua Lipa|2019
New Rules|Dua Lipa|2017
drivers license|Olivia Rodrigo|2021
good 4 u|Olivia Rodrigo|2021
Espresso|Sabrina Carpenter|2024
BIRDS OF A FEATHER|Billie Eilish|2024
Dance Monkey|Tones And I|2019
Rehab|Amy Winehouse|2006
Back to Black|Amy Winehouse|2006
Unwritten|Natasha Bedingfield|2004
Murder on the Dancefloor|Sophie Ellis-Bextor|2001
Dynamite|BTS|2020
Beautiful Things|Benson Boone|2024
TiK ToK|Ke$ha|2009
`),
    lista('dance', `
Dancing Queen|ABBA|1976
Stayin' Alive|Bee Gees|1977
I Will Survive|Gloria Gaynor|1978
September|Earth, Wind & Fire|1978
Believe|Cher|1998
The Rhythm of the Night|Corona|1993
What Is Love|Haddaway|1993
Barbie Girl|Aqua|1997
I Gotta Feeling|Black Eyed Peas|2009
Get Lucky|Daft Punk|2013
Gimme! Gimme! Gimme! (A Man After Midnight)|ABBA|1979
Take a Chance on Me|ABBA|1977
How Deep Is Your Love|Bee Gees|1977
More Than a Woman|Bee Gees|1977
Boogie Wonderland|Earth, Wind & Fire|1979
Y.M.C.A.|Village People|1978
Macho Man|Village People|1978
Le Freak|Chic|1978
Good Times|Chic|1979
Hot Stuff|Donna Summer|1979
Last Dance|Donna Summer|1978
I Feel Love|Donna Summer|1977
Funkytown|Lipps Inc.|1980
Celebration|Kool & The Gang|1980
Get Down on It|Kool & The Gang|1981
It's Raining Men|The Weather Girls|1982
That's the Way (I Like It)|KC & The Sunshine Band|1975
Give It Up|KC & The Sunshine Band|1982
Kung Fu Fighting|Carl Douglas|1974
Daddy Cool|Boney M.|1976
Rasputin|Boney M.|1978
Born to Be Alive|Patrick Hernandez|1979
Ring My Bell|Anita Ward|1979
We Are Family|Sister Sledge|1979
Never Can Say Goodbye|Gloria Gaynor|1975
Play That Funky Music|Wild Cherry|1976
Don't Leave Me This Way|Thelma Houston|1976
Rhythm Is a Dancer|SNAP!|1992
The Power|SNAP!|1990
Pump Up the Jam|Technotronic|1989
Gonna Make You Sweat (Everybody Dance Now)|C+C Music Factory|1990
Mr. Vain|Culture Beat|1993
Be My Lover|La Bouche|1995
Another Night|Real McCoy|1993
All That She Wants|Ace of Base|1992
The Sign|Ace of Base|1993
Scatman (ski-ba-bop-ba-dop-bop)|Scatman John|1994
No Limit|2 Unlimited|1993
Blue (Da Ba Dee)|Eiffel 65|1998
Freed from Desire|Gala|1996
Baby Baby|Corona|1994
Children|Robert Miles|1995
Around the World|Daft Punk|1997
One More Time|Daft Punk|2000
Boom, Boom, Boom, Boom!!|Vengaboys|1998
We Like to Party! (The Vengabus)|Vengaboys|1998
Dragostea Din Tei|O-Zone|2003
Infinity|Guru Josh Project|2008
Titanium|David Guetta|2011
When Love Takes Over|David Guetta|2009
Memories|David Guetta|2009
Wake Me Up|Avicii|2013
Levels|Avicii|2011
Hey Brother|Avicii|2013
Don't You Worry Child|Swedish House Mafia|2012
Summer|Calvin Harris|2014
Feel So Close|Calvin Harris|2011
Lean On|Major Lazer|2015
Waves|Mr. Probz|2013
Rather Be|Clean Bandit|2014
Faded|Alan Walker|2015
Closer|The Chainsmokers|2016
Hear Me Now|Alok|2016
Party Rock Anthem|LMFAO|2011
Pump It|Black Eyed Peas|2005
Mr. Saxobeat|Alexandra Stan|2011
Better Off Alone|Alice Deejay|1998
`),
    lista('rap', `
Lose Yourself|Eminem|2002
Without Me|Eminem|2002
The Real Slim Shady|Eminem|2000
Stan|Eminem|2000
Love the Way You Lie|Eminem|2010
Gangsta's Paradise|Coolio|1995
California Love|2Pac|1995
Changes|2Pac|1998
Still D.R.E.|Dr. Dre|1999
The Next Episode|Dr. Dre|1999
In Da Club|50 Cent|2003
Candy Shop|50 Cent|2005
Drop It Like It's Hot|Snoop Dogg|2004
Hypnotize|The Notorious B.I.G.|1997
Juicy|The Notorious B.I.G.|1994
Ice Ice Baby|Vanilla Ice|1990
Jump Around|House of Pain|1992
Insane in the Brain|Cypress Hill|1993
Rapper's Delight|The Sugarhill Gang|1979
Killing Me Softly With His Song|Fugees|1996
Ready or Not|Fugees|1996
No Diggity|Blackstreet|1996
No Scrubs|TLC|1999
Waterfalls|TLC|1994
Say My Name|Destiny's Child|1999
Survivor|Destiny's Child|2001
Fallin'|Alicia Keys|2001
If I Ain't Got You|Alicia Keys|2003
No One|Alicia Keys|2007
Empire State of Mind|JAY-Z|2009
Stronger|Kanye West|2007
Gold Digger|Kanye West|2005
Yeah!|USHER|2004
Burn|USHER|2004
Hey Ya!|OutKast|2003
Ms. Jackson|OutKast|2000
Hot in Herre|Nelly|2002
Dilemma|Nelly|2002
Where Is the Love?|Black Eyed Peas|2003
So Sick|Ne-Yo|2006
Because of You|Ne-Yo|2007
Smack That|Akon|2006
Don't Matter|Akon|2006
Lonely|Akon|2005
With You|Chris Brown|2007
Forever|Chris Brown|2008
Hotline Bling|Drake|2015
God's Plan|Drake|2018
One Dance|Drake|2016
HUMBLE.|Kendrick Lamar|2017
Not Like Us|Kendrick Lamar|2024
Old Town Road|Lil Nas X|2019
SICKO MODE|Travis Scott|2018
Sunflower|Post Malone|2018
Circles|Post Malone|2019
rockstar|Post Malone|2017
Low|Flo Rida|2007
Whistle|Flo Rida|2012
Can't Hold Us|Macklemore & Ryan Lewis|2011
Thrift Shop|Macklemore & Ryan Lewis|2012
Family Affair|Mary J. Blige|2001
Return of the Mack|Mark Morrison|1996
This Is How We Do It|Montell Jordan|1995
End of the Road|Boyz II Men|1992
U Can't Touch This|MC Hammer|1990
It's Like That|RUN DMC|1997
Walk This Way|RUN DMC|1986
It's Tricky|RUN DMC|1986
`),
    lista('latina', `
Whenever, Wherever|Shakira|2001
Hips Don't Lie|Shakira|2005
Despacito|Luis Fonsi|2017
La Camisa Negra|Juanes|2004
A Dios Le Pido|Juanes|2002
Livin' la Vida Loca|Ricky Martin|1999
María|Ricky Martin|1995
La Copa de la Vida|Ricky Martin|1998
Vente Pa' Ca|Ricky Martin|2016
Waka Waka (This Time for Africa)|Shakira|2010
Loca|Shakira|2010
La Tortura|Shakira|2005
Estoy Aquí|Shakira|1995
Ojos Así|Shakira|1998
Corazón Partío|Alejandro Sanz|1997
Amiga Mía|Alejandro Sanz|1997
Y, ¿Si Fuera Ella?|Alejandro Sanz|1997
No Me Doy por Vencido|Luis Fonsi|2008
Échame la Culpa|Luis Fonsi|2017
Macarena|Los del Río|1993
Aserejé|Las Ketchup|2002
Rebelde|RBD|2004
Sálvame|RBD|2004
Solo Quédate en Silencio|RBD|2004
Nuestro Amor|RBD|2005
Amor Prohibido|Selena|1994
Como la Flor|Selena|1992
Bidi Bidi Bom Bom|Selena|1994
Gasolina|Daddy Yankee|2004
Con Calma|Daddy Yankee|2019
Dura|Daddy Yankee|2018
Danza Kuduro|Don Omar|2010
Taboo|Don Omar|2010
Bailando|Enrique Iglesias|2014
Súbeme la Radio|Enrique Iglesias|2017
Experiencia Religiosa|Enrique Iglesias|1995
Vivir Mi Vida|Marc Anthony|2013
La Bamba|Ritchie Valens|1958
Bamboléo|Gipsy Kings|1987
Volare|Gipsy Kings|1989
Djobi Djoba|Gipsy Kings|1987
Oye Cómo Va|Santana|1970
Smooth|Santana|1999
Black Magic Woman|Santana|1970
Conga|Miami Sound Machine|1985
Bésame Mucho|Trío Los Panchos|1951
Sabor a Mí|Trío Los Panchos|1959
El Reloj|Luis Miguel|1997
La Barca|Luis Miguel|1991
Ahora Te Puedes Marchar|Luis Miguel|1987
Me Enamoré|Shakira|2017
Guantanamera|Celia Cruz|1966
La Vida Es un Carnaval|Celia Cruz|1998
Chan Chan|Buena Vista Social Club|1997
Mi Gente|J Balvin|2017
Ginza|J Balvin|2015
Tusa|KAROL G|2019
Provenza|KAROL G|2022
Si Antes Te Hubiera Conocido|KAROL G|2024
Felices los 4|Maluma|2017
Hawái|Maluma|2020
Obsesión|Aventura|2002
Propuesta Indecente|Romeo Santos|2013
Dákiti|Bad Bunny|2020
Tití Me Preguntó|Bad Bunny|2022
DtMF|Bad Bunny|2025
Burbujas de Amor|Juan Luis Guerra|1990
Ojalá Que Llueva Café|Juan Luis Guerra|1989
Me Gustas Tú|Manu Chao|2001
Clandestino|Manu Chao|1998
De Música Ligera|Soda Stereo|1990
Persiana Americana|Soda Stereo|1986
Mariposa Tecknicolor|Fito Páez|1994
Eres|Café Tacvba|2003
Oye Mi Amor|Maná|1992
Rayando el Sol|Maná|1990
Vivir Sin Aire|Maná|1992
Corazón Espinado|Santana|1999
Labios Compartidos|Maná|2006
Suavemente|Elvis Crespo|1998
Calma|Pedro Capó|2018
Robarte un Beso|Carlos Vives|2017
La Bicicleta|Carlos Vives|2016
Colgando en Tus Manos|Carlos Baute|2008
Querida|Juan Gabriel|1984
Me Va a Extrañar|Ricardo Montaner|1991
`),
    lista('umso', `
Video Killed the Radio Star|The Buggles|1979
My Sharona|The Knack|1979
Come On Eileen|Dexys Midnight Runners|1982
99 Luftballons|Nena|1983
I'm Gonna Be (500 Miles)|The Proclaimers|1988
Don't Worry Be Happy|Bobby McFerrin|1988
Groove Is in the Heart|Deee-Lite|1990
I'm Too Sexy|Right Said Fred|1991
Informer|Snow|1992
Cotton Eye Joe|Rednex|1994
Lovefool|The Cardigans|1996
Tubthumping|Chumbawamba|1997
Closing Time|Semisonic|1998
You Get What You Give|New Radicals|1998
Kiss Me|Sixpence None the Richer|1997
Mambo No. 5 (A Little Bit of...)|Lou Bega|1999
Who Let the Dogs Out|Baha Men|2000
Teenage Dirtbag|Wheatus|1999
Because I Got High|Afroman|2001
All the Things She Said|t.A.T.u.|2002
Stacy's Mom|Fountains of Wayne|2003
You're Beautiful|James Blunt|2004
Bad Day|Daniel Powter|2005
Hey There Delilah|Plain White T's|2005
Gangnam Style|PSY|2012
Harlem Shake|Baauer|2012
The Fox (What Does the Fox Say?)|Ylvis|2013
Let Her Go|Passenger|2012
Rude|MAGIC!|2013
Take Me to Church|Hozier|2013
Maniac|Michael Sembello|1983
Spirit in the Sky|Norman Greenbaum|1969
In the Summertime|Mungo Jerry|1970
Black Betty|Ram Jam|1977
Afternoon Delight|Starland Vocal Band|1976
Pop Muzik|M|1979
Sunglasses at Night|Corey Hart|1984
Axel F|Crazy Frog|2005
I Melt with You|Modern English|1982
Relax|Frankie Goes to Hollywood|1983
Life Is a Highway|Tom Cochrane|1991
Breakfast at Tiffany's|Deep Blue Something|1995
One of Us|Joan Osborne|1995
Missing|Everything But the Girl|1994
Save Tonight|Eagle-Eye Cherry|1997
Mmm Mmm Mmm Mmm|Crash Test Dummies|1993
Absolutely (Story of a Girl)|Nine Days|2000
A Thousand Miles|Vanessa Carlton|2002
Butterfly|Crazy Town|2000
Lambada|Kaoma|1989
Riptide|Vance Joy|2013
Walking on Sunshine|Katrina & The Waves|1985
Turning Japanese|The Vapors|1980
A Cera|O Surto|2000
Florentina|Tiririca|1996
Kátia Flávia, a Godiva do Irajá|Fausto Fawcett|1987
Tic Tic Nervoso|Magazine|1983
Adelaide|Inimigos do Rei|1989
Totalmente Demais|Hanói Hanói|1986
Perdidos na Selva|Gang 90|1981
Caneta Azul|Manoel Gomes|2019
Jenifer|Gabriel Diniz|2018
`));
  // De quem ficou conhecido por uma música só, mas que já está em outro estilo: entra também em One hit wonders
  const UMSO = `
Ice Ice Baby|Vanilla Ice
What's Up?|4 Non Blondes
Macarena|Los del Río
What Is Love|Haddaway
Scatman (ski-ba-bop-ba-dop-bop)|Scatman John
Bitter Sweet Symphony|The Verve
Torn|Natalie Imbruglia
Barbie Girl|Aqua
Blue (Da Ba Dee)|Eiffel 65
Aserejé|Las Ketchup
Dragostea Din Tei|O-Zone
Pumped Up Kicks|Foster the People
Somebody That I Used to Know|Gotye
Call Me Maybe|Carly Rae Jepsen
Waves|Mr. Probz
Dance Monkey|Tones And I
Funkytown|Lipps Inc.
Kung Fu Fighting|Carl Douglas
Born to Be Alive|Patrick Hernandez
Ring My Bell|Anita Ward
Play That Funky Music|Wild Cherry
Don't Leave Me This Way|Thelma Houston
It's Raining Men|The Weather Girls
Tainted Love|Soft Cell
Take on Me|a-ha
The Final Countdown|Europe
Mr. Saxobeat|Alexandra Stan
Infinity|Guru Josh Project
Freed from Desire|Gala
Primeiros Erros|Kiko Zambianchi
Morango do Nordeste|Lairton e Seus Teclados
Xibom Bombom|As Meninas
Menina Veneno|Ritchie
Trem-Bala|Ana Vilela
Lepo Lepo|Psirico
Minha Mulher Não Deixa Não|Reginho
Um Morto Muito Louco|Jack & Chocolate
Nuvem Passageira|Hermes Aquino
Vagalumes|Pollo
Ela Só Pensa em Beijar|MC Leozinho
Rebolation|Parangolé
Na Rua, na Chuva, na Fazenda|Hyldon
Sonho de Ícaro|Biafra
Estoy Enamorado|Donato & Estéfano
Onda Onda (Olha a Onda)|Tchakabum
Uma Bomba|Braga Boys
`.trim().split('\n');
  MUSICAS.forEach((m) => { if (m.cat === 'umso' || UMSO.includes(m.t + '|' + m.a)) m.umso = true; });

  // Filmes e séries: Nome mostrado|outros nomes aceitos (;)|Música|Artista|Ano do filme
  const FILMES = `
Titanic||My Heart Will Go On|Céline Dion|1997
O Guarda-Costas|The Bodyguard|I Will Always Love You|Whitney Houston|1992
Ghost: Do Outro Lado da Vida|Ghost|Unchained Melody|The Righteous Brothers|1990
Dirty Dancing: Ritmo Quente|Dirty Dancing|(I've Had) The Time of My Life|Bill Medley|1987
Flashdance||Flashdance... What a Feeling|Irene Cara|1983
Footloose|Footloose: Ritmo Louco|Footloose|Kenny Loggins|1984
Top Gun: Ases Indomáveis|Top Gun|Danger Zone|Kenny Loggins|1986
Rocky III|Rocky;Rocky Balboa|Eye of the Tiger|Survivor|1982
Rocky: Um Lutador|Rocky;Rocky Balboa|Gonna Fly Now|Bill Conti|1976
Os Caça-Fantasmas|Ghostbusters;Caça-Fantasmas|Ghostbusters|Ray Parker Jr.|1984
De Volta para o Futuro|Back to the Future|The Power of Love|Huey Lewis & The News|1985
Uma Linda Mulher|Pretty Woman|Oh, Pretty Woman|Roy Orbison|1990
Armageddon||I Don't Want to Miss a Thing|Aerosmith|1998
Grease: Nos Tempos da Brilhantina|Grease|You're the One That I Want|John Travolta|1978
Os Embalos de Sábado à Noite|Saturday Night Fever|Night Fever|Bee Gees|1977
Homens de Preto|Men in Black;MIB|Men in Black|Will Smith|1997
8 Mile: Rua das Ilusões|8 Mile|Lose Yourself|Eminem|2002
Pulp Fiction: Tempo de Violência|Pulp Fiction|Misirlou|Dick Dale|1994
Shrek||I'm a Believer|Smash Mouth|2001
O Clube dos Cinco|The Breakfast Club|Don't You (Forget About Me)|Simple Minds|1985
Nasce uma Estrela|A Star Is Born|Always Remember Us This Way|Lady Gaga|2018
Velozes e Furiosos 7|Velozes e Furiosos;Fast and Furious|See You Again|Wiz Khalifa|2015
Crepúsculo|Twilight|A Thousand Years|Christina Perri|2011
Frozen: Uma Aventura Congelante|Frozen|Let It Go|Idina Menzel|2013
O Rei Leão|The Lion King|Circle of Life|Carmen Twillie|1994
Moana: Um Mar de Aventuras|Moana|How Far I'll Go|Auli'i Cravalho|2016
Aladdin||A Whole New World|Peabo Bryson|1992
Toy Story||You've Got a Friend in Me|Randy Newman|1995
Viva: A Vida É uma Festa|Coco;Viva|Un Poco Loco|Anthony Gonzalez|2017
A Bela e a Fera|Beauty and the Beast|Beauty and the Beast|Céline Dion|1991
Guardiões da Galáxia|Guardians of the Galaxy|Hooked on a Feeling|Blue Swede|2014
007: Operação Skyfall|Skyfall;007;James Bond|Skyfall|Adele|2012
007: Viva e Deixe Morrer|Live and Let Die;007;James Bond|Live and Let Die|Wings|1973
Star Wars|Guerra nas Estrelas|The Imperial March|John Williams|1977
Indiana Jones|Os Caçadores da Arca Perdida|Raiders March|John Williams|1981
Jurassic Park|O Parque dos Dinossauros;Jurassic Park: O Parque dos Dinossauros|Theme from Jurassic Park|John Williams|1993
Tubarão|Jaws|Main Title (Theme From "Jaws")|John Williams|1975
E.T.: O Extraterrestre|ET;O Extraterrestre|Flying|John Williams|1982
Harry Potter|Harry Potter e a Pedra Filosofal|Hedwig's Theme|John Williams|2001
Superman|Super-Homem|Theme from Superman|John Williams|1978
Piratas do Caribe|Pirates of the Caribbean|He's a Pirate|Klaus Badelt|2003
Gladiador|Gladiator|Now We Are Free|Lisa Gerrard|2000
A Origem|Inception|Time|Hans Zimmer|2010
Interestelar|Interstellar|Cornfield Chase|Hans Zimmer|2014
O Poderoso Chefão|The Godfather|Love Theme from The Godfather|Nino Rota|1972
Três Homens em Conflito|O Bom, o Mau e o Feio;The Good, the Bad and the Ugly|The Good, the Bad and the Ugly|Ennio Morricone|1966
Carruagens de Fogo|Chariots of Fire|Chariots of Fire|Vangelis|1981
Missão: Impossível|Mission Impossible|Mission: Impossible|Lalo Schifrin|1996
Forrest Gump: O Contador de Histórias|Forrest Gump|I'm Forrest... Forrest Gump|Alan Silvestri|1994
Vingadores|The Avengers;Os Vingadores|The Avengers|Alan Silvestri|2012
Um Tira da Pesada|Beverly Hills Cop|Axel F|Harold Faltermeyer|1984
A Pantera Cor-de-Rosa|The Pink Panther;Pantera Cor de Rosa|The Pink Panther Theme|Henry Mancini|1963
Halloween||Halloween Theme|John Carpenter|1978
O Exorcista|The Exorcist|Tubular Bells|Mike Oldfield|1973
Matrix|The Matrix|Wake Up|Rage Against The Machine|1999
O Último dos Moicanos|The Last of the Mohicans|Promentory|Trevor Jones|1992
Barbie||Dance the Night|Dua Lipa|2023
La La Land: Cantando Estações|La La Land|City of Stars|Ryan Gosling|2016
O Rei do Show|The Greatest Showman|This Is Me|Keala Settle|2017
Mamma Mia!||Mamma Mia|ABBA|2008
Lisbela e o Prisioneiro||Você Não Me Ensinou a Te Esquecer|Caetano Veloso|2003
Tropa de Elite||Tropa de Elite|Tihuana|2007
Friends||I'll Be There for You|The Rembrandts|1994
Game of Thrones|GOT|Main Title|Ramin Djawadi|2011
Stranger Things||Stranger Things|Kyle Dixon & Michael Stein|2016
Um Maluco no Pedaço|The Fresh Prince of Bel-Air|The Fresh Prince of Bel-Air|DJ Jazzy Jeff & The Fresh Prince|1990
La Casa de Papel|Money Heist|My Life Is Going On|Cecilia Krull|2017
Peaky Blinders||Red Right Hand|Nick Cave & The Bad Seeds|2013
CSI|CSI: Investigação Criminal|Who Are You|The Who|2000
House|Dr. House|Teardrop|Massive Attack|2004
Dois Homens e Meio|Two and a Half Men|||2003
The Big Bang Theory|Big Bang|Big Bang Theory Theme|Barenaked Ladies|2007
Os Simpsons|The Simpsons|The Simpsons|Danny Elfman|1989
Baywatch|SOS Malibu|I'm Always Here|Jimi Jamison|1989
Arquivo X|The X-Files|The X-Files|Mark Snow|1993
Succession||Succession (Main Title Theme)|Nicholas Britell|2018
Smallville||Save Me|Remy Zero|2001
The O.C.|The OC;Um Estranho no Paraíso|California|Phantom Planet|2003
Supernatural|Sobrenatural|Carry On Wayward Son|Kansas|2005
Pokémon||Pokémon Theme|Jason Paige|1997
Wandinha|Wednesday|Goo Goo Muck|The Cramps|2022
Família Soprano|The Sopranos;Os Sopranos|Woke Up This Morning|Alabama 3|1999
Vikings||If I Had a Heart|Fever Ray|2013
Breaking Bad||Baby Blue|Badfinger|2008
Saltburn||Murder on the Dancefloor|Sophie Ellis-Bextor|2023
As Branquelas|White Chicks|A Thousand Miles|Vanessa Carlton|2004
Clube da Luta|Fight Club|Where Is My Mind?|Pixies|1999
Táxi Driver|Taxi Driver|||1976
`.trim().split('\n').map((l) => { const [f, al, t, a, ano] = l.split('|'); return { f, al: al ? al.split(';') : [], t, a, ano: +ano, cat: 'filme' }; });

  // Só para a lista de respostas não entregar quais filmes estão no jogo
  const FILMES_EXTRA = 'Avatar;Batman;Homem-Aranha;Homem de Ferro;Pantera Negra;Coringa;O Senhor dos Anéis;O Hobbit;As Crônicas de Nárnia;Jogos Vorazes;Divergente;Deadpool;X-Men;Thor;Capitão América;Mulher-Maravilha;Aquaman;Procurando Nemo;Monstros S.A.;Os Incríveis;Carros;Ratatouille;Divertida Mente;Enrolados;Mulan;Pocahontas;Cinderela;Branca de Neve;A Pequena Sereia;Encanto;Lilo & Stitch;Madagascar;A Era do Gelo;Meu Malvado Favorito;Minions;Kung Fu Panda;Como Treinar o Seu Dragão;Cidade de Deus;Central do Brasil;O Auto da Compadecida;Minha Mãe É uma Peça;Se Eu Fosse Você;Ainda Estou Aqui;Dois Filhos de Francisco;Carandiru;Bohemian Rhapsody;Rocketman;Escola de Rock;Mudança de Hábito;Curtindo a Vida Adoidado;Karatê Kid;Os Goonies;Gremlins;O Exterminador do Futuro;RoboCop;Rambo;Duro de Matar;Máquina Mortífera;Predador;Alien;Mad Max;Blade Runner;O Iluminado;Psicose;Pânico;Sexta-Feira 13;A Hora do Pesadelo;It: A Coisa;Invocação do Mal;Oppenheimer;Duna;Parasita;O Lobo de Wall Street;Django Livre;Kill Bill;Bastardos Inglórios;Scarface;Os Bons Companheiros;Cassino;Um Sonho de Liberdade;À Espera de um Milagre;A Lista de Schindler;O Resgate do Soldado Ryan;Náufrago;O Diabo Veste Prada;Legalmente Loira;Meninas Malvadas;Como Se Fosse a Primeira Vez;Click;Diário de uma Paixão;Esqueceram de Mim;O Máskara;Debi & Loide;Ace Ventura;Se Beber, Não Case;Gente Grande;Lost;Grey\'s Anatomy;The Walking Dead;Dexter;Prison Break;Vis a Vis;Round 6;Dark;Elite;Sex and the City;Gossip Girl;How I Met Your Mother;Brooklyn Nine-Nine;The Office;Modern Family;Todo Mundo Odeia o Chris;Eu, a Patroa e as Crianças;Chaves;Chapolin;The Crown;Bridgerton;The Last of Us;The Witcher;The Mandalorian;A Grande Família;Sai de Baixo;Malhação;Cavaleiros do Zodíaco;Dragon Ball;Naruto;Better Call Saul;Suits;Lúcifer;Emily em Paris'.split(';');

  G.ACERVO = {
    musicas: MUSICAS,
    filmes: FILMES.filter((x) => x.t),
    nomesFilmes: FILMES.map((x) => ({ n: x.f, al: x.al })).concat(FILMES_EXTRA.map((n) => ({ n, al: [] }))),
    cats: { raiz: 'Sertanejo raiz', romantico: 'Sertanejo anos 80 e 90', universitario: 'Sertanejo universitário', atual: 'Sertanejo atual', rocknac: 'Rock nacional', popnac: 'Pop nacional', mpb: 'MPB e bossa nova', romnac: 'Românticas e jovem guarda', samba: 'Samba', pagode: 'Pagode', axe: 'Axé', forro: 'Forró e piseiro', reggaerap: 'Reggae e rap nacional', funk: 'Funk', rockcl: 'Rock clássico', rocknovo: 'Rock anos 90 em diante', pop: 'Pop internacional', dance: 'Disco e dance', rap: 'Rap e R&B', latina: 'Latinas', umso: 'One hit wonders' },
    grupos: { Brasil: ['raiz', 'romantico', 'universitario', 'atual', 'rocknac', 'popnac', 'mpb', 'romnac', 'samba', 'pagode', 'axe', 'forro', 'reggaerap', 'funk'], Internacional: ['rockcl', 'rocknovo', 'pop', 'dance', 'rap', 'latina'], Especial: ['umso'] },
    tem: (m, cats) => !cats.length || cats.includes(m.cat) || (m.umso && cats.includes('umso')),
    decadas: { 70: 'Até os anos 70', 80: 'Anos 80', 90: 'Anos 90', 2000: 'Anos 2000', 2010: '2010 em diante' },
    decada: (ano) => ano < 1980 ? '70' : ano < 1990 ? '80' : ano < 2000 ? '90' : ano < 2010 ? '2000' : '2010',
  };
})(typeof window !== 'undefined' ? window : globalThis);
