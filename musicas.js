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
Tribunal do amor|Milionário & José Rico|~1979
Decida|Milionário & José Rico|~1979
Vontade dividida|Milionário & José Rico|1994
Se For Passar Em Goiânia|Trio Parada Dura|~1983
Vivendo Aqui No Mato|Trio Parada Dura|1991
Castelo De Amor|Trio Parada Dura|1979
Deus e Eu No Sertão|Renato Teixeira|2015
Amanheceu, Peguei a Viola|Renato Teixeira|1984
Tocando Em Frente|Renato Teixeira|1992
Cabecinha No Ombro|Renato Teixeira|2015
Um violeiro toca|Almir Sater|1989
Comitiva Esperança|Almir Sater|1991
Trem do Pantanal|Almir Sater|1982
Moreninha linda|Tonico & Tinoco|~1958
Cavalo Preto|Sérgio Reis|1981
Menino da porteira|Tião Carreiro & Pardinho|1973
A coisa tá feia|Tião Carreiro & Pardinho|~1966
Meu Reino Encantado|Liu & Léu|2003
Prato do dia|Tião Carreiro & Paraíso|~1979
Chora Viola|Tião Carreiro & Paraíso|~1979
Se Ainda Existe Amor|Lourenço & Lourival|~1984
Couro de Boi|Lourenço & Lourival|~1984
Mala Amarela|Lourenço & Lourival|~1984
Franguinho na Panela|Lourenço & Lourival|~1984
Ilusão De Uma Vida|Zico & Zeca|~1964
Saudade de Minha Terra|Belmonte & Amaraí|1979
O Ipê E O Prisioneiro (Ipê Florido)|Abel & Caim|1979
Cadeira De Balanço|Craveiro & Cravinho|2003
O Poder do Criador|Goiano & Paranaense|1960
O Vaqueiro|Goiano & Paranaense|2005
Saco de Ouro|Mococa & Paraíso|1986
Nóis Enverga Mas Não Quebra|Gino & Geno|1989
Apaixonado por você|Gino & Geno|1989
Ela Chorou De Amor|Gino & Geno|1989
Pinga Na Garganta|Gino & Geno|1989
Morena Bonita|Gino & Geno|1995
Amor Distante|Gino & Geno|2012
O Lavrador E O Operário|Léo Canhoto & Robertinho|1978
Caboclo Centenário|Dino Franco & Mouraí|1984
A menina e a sucuri|Cacique & Pajé|1994
Viajante solitário|Cezar & Paulinho|1995
Duas Vezes Você|Cezar & Paulinho|1992
Morto de saudade sua|Cezar & Paulinho|1992
Franguinho Na Panela|Cezar & Paulinho|2004
Seu Amor Ainda É Tudo|Cezar & Paulinho|2002
Terra Tombada|Cezar & Paulinho|2012
Chico Mineiro|Rolando Boldrin|~1991
Moda da Mula Preta|Rolando Boldrin|~1991
Diário do Caipira|Zé Mulato & Cassiano|1999
É o Peão|Mayck & Lyan|2024
Boi Soberano|Mayck & Lyan|2022
Nelore Valente|Mayck & Lyan|2022
Chuva no Pantanal|Mayck & Lyan|2022
Proposta|Mayck & Lyan|2026
Frio da Madrugada|Rionegro & Solimões|1998
Cowboy Chora|Rionegro & Solimões|~2012
Ninguém Faz Igual|Rionegro & Solimões|~2012
Fivela Com Fivela|Rionegro & Solimões|~2012
Peão Apaixonado|Rionegro & Solimões|1997
Tô Por Aí|Rionegro & Solimões|2002
Carro de Boi|Ronaldo Viola & João Carvalho|1999
Rainha do Meu Destino|Ronaldo Viola & João Carvalho|1994
Assino Com X|Gilberto & Gilmar|1998
Nóis Não Vive Sem Muié|Gilberto & Gilmar|2008
Só Mais Uma Vez|Gilberto & Gilmar|1998
Capa de Revista|Gilberto & Gilmar|1998
Triste|Gilberto & Gilmar|1998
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
Vermelho|Fafá de Belém|1996
Coraçao Do Agreste|Fafá de Belém|1989
Amor Cigano|Fafá de Belém|1989
Dama Da Noite|João Mineiro & Marciano|~1985
Aline|João Mineiro & Marciano|1988
Majestade o Sabiá|Roberta Miranda|1997
A Majestade o Sabiá|Roberta Miranda|~1990
Eu te amo, te amo, te amo|Roberta Miranda|1994
Cheiro de shampoo|Chrystian & Ralf|1993
Esse amor que me mata|Chrystian & Ralf|1995
O Que Tiver Que Vir Virá|Chrystian & Ralf|1992
Chora peito|Chrystian & Ralf|1986
Tentei Te Esquecer|Matogrosso & Mathias|2003
Enquanto o Sol Brilhar (Amor Sem Fim)|Matogrosso & Mathias|2004
E Aí|Matogrosso & Mathias|2014
Frente a Frente|Matogrosso & Mathias|2003
Um Degrau na Escada|Leonardo|2014
Ainda Ontem Chorei de Saudade|Leonardo|2014
Deixaria Tudo (Dejaria Todo)|Leonardo|2000
Não Aprendi a Dizer Adeus|Leonardo|1994
Estou Apaixonado|Daniel|1994
Só dá Você Na Minha Vida|Daniel|1994
Declaração de amor|Daniel|1998
A Loira do Carro Branco|Daniel|2001
Minha estrela perdida|João Paulo & Daniel|1994
Só dá você na minha vida|João Paulo & Daniel|1994
Poeira da estrada|João Paulo & Daniel|1994
Fazenda são francisco (Maior proeza)|João Paulo & Daniel|1994
Só pensando em você|Rick & Renner|2002
Acredite! Vai Passar|Rick & Renner|~2002
Nos bares da cidade|Rick & Renner|2002
A força do amor|Rick & Renner|2003
1000 Corações|Gian & Giovani|1998
Olha amor|Gian & Giovani|1992
Convite de Casamento|Gian & Giovani|~1994
Nem Dormindo Consigo Te Esquecer|Gian & Giovani|1992
Página De Amigos|Gian & Giovani|~1994
Te Quero Pra Mim|Edson & Hudson|1993
Mala Pronta|Edson & Hudson|2024
Por Te Amar Assim|Edson & Hudson|2024
Dois Comprometidos|Edson & Hudson|2023
É mentira dela|Teodoro & Sampaio|2003
Paixão proibida|Teodoro & Sampaio|2003
Pitoco|Teodoro & Sampaio|2009
Passe Livre|Teodoro & Sampaio|1988
Mulher chorana|Teodoro & Sampaio|2003
Amor Clandestino|Marciano|1990
Liguei pra Dizer Que Te Amo|Alan & Aladim|1987
Laço Aberto|Ataíde & Alexandre|2002
Liguei Pra Dizer Que Te Amo|Ataíde & Alexandre|2009
Estrada do Amor|Ataíde & Alexandre|2001
Deus Me Livre|Ataíde & Alexandre|1998
Estrelinha|Di Paullo & Paulino|2018
Amor de Primavera|Di Paullo & Paulino|2002
No Céu dos Braços Teus|Di Paullo & Paulino|2000
Ponto Final|Di Paullo & Paulino|2012
Onde Anda Você|Di Paullo & Paulino|2002
Chorar de Soluçar|Di Paullo & Paulino|~2007
Deus Me Livre|Althair & Alexandre|2002
Laço Aberto|Althair & Alexandre|2005
Agenda Rabiscada|Althair & Alexandre|2016
Estrada Do Amor|Althair & Alexandre|2001
Por Te Amar Assim (Por Amarte Asi)|Marlon & Maicon|2001
Preciso de Você Agora|Marlon & Maicon|2006
Se É Amor Não Sei|Cleiton & Camargo|2000
Doce Mistério|Cleiton & Camargo|1998
Os corações não são iguais|Hugo & Tiago|2006
Gaguinho|Hugo & Tiago|2013
O Amor de Antes|Hugo & Tiago|2009
Apaixonado|Hugo & Tiago|~2011
Toque de Mágica|Pedro & Thiago|2005
Você Não Sabe Amar|Chico Rey & Paraná|1995
Tá Com Raiva de Mim|Chico Rey & Paraná|2000
Um Degrau Na Escada|Chico Rey & Paraná|2004
Canarinho Prisioneiro|Chico Rey & Paraná|1995
Liguei Pra Dizer Que Te Amo|Chico Rey & Paraná|2002
Amor Rebelde|Chico Rey & Paraná|2002
Dia De Formatura|Nalva Aguiar|1992
Mississipi|Jayne|1996
Estrada Afora|Sula Miranda|1991
Cristal de Caminhoneiro|Sula Miranda|~1991
Amor de Violeiro|Eduardo Costa|2002
Saudade|Eduardo Costa|2007
Cada Volta é um Recomeço|Eduardo Costa|2017
Ainda Tô Aí|Eduardo Costa|2020
Saco de Ouro|Eduardo Costa|2017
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
Implorando Pra Trair|Michel Teló|2014
Humilde Residência|Michel Teló|2011
Sem Esse Coração|João Bosco & Vinícius|2010
Vacilão|João Bosco & Vinícius|~2009
Deixaria Tudo (Dejaria Todo)|João Bosco & Vinícius|2009
Balada Louca|Munhoz & Mariano|2012
Copo Na Mão|Munhoz & Mariano|2014
A Bela E O Fera|Munhoz & Mariano|2012
Lembranças de Amor|Victor & Leo|2003
Deus e Eu no Sertão|Victor & Leo|2005
10 Minutos Longe de Você|Victor & Leo|2015
Aí Cê Me Quebra|César Menotti & Fabiano|~2006
Prepara o Teu Psicológico|César Menotti & Fabiano|~2006
Você Vai Ver|César Menotti & Fabiano|2008
Louquinha|João Lucas & Marcelo|2012
Agora É pra Valer|João Lucas & Marcelo|2014
Se Beijar Na Boca da Sapinho|João Lucas & Marcelo|2013
Meu Coração Pede Carona|João Neto & Frederico|2011
Meia Noite E Meia|Guilherme & Santiago|2014
Esqueci Você|Henrique & Diego|2015
Zuar e Beber|Henrique & Diego|2013
Festa Boa|Henrique & Diego|2013
5 Horas da Manhã|Henrique & Diego|2013
Circo|Paula Fernandes|~2010
Sensações|Paula Fernandes|2010
Você Merece Cachê|Israel Novaes|2015
Coisas Esotéricas|Maria Cecília & Rodolfo|2009
Quem Ama Cuida|Maria Cecília & Rodolfo|2009
Receita de Amar|George Henrique & Rodrigo|2015
Cigana|Hugo Pena & Gabriel|2005
Mala Pronta|Hugo Pena & Gabriel|2008
Jeito Carinhoso|Jads & Jadson|2009
Planos Impossíveis|Jads & Jadson|2009
Toca um João Mineiro e Marciano|Jads & Jadson|2014
Noite Fracassada|Jads & Jadson|2006
Amo Você (Te Amar Até o Fim)|Jads & Jadson|2014
Zé Trovão|Jads & Jadson|2006
Caso Indefinido|Cristiano Araújo|2013
De Quem É A Culpa?|Cristiano Araújo|~2013
É Com Ela Que Eu Estou|Cristiano Araújo|2014
Efeitos|Cristiano Araújo|2011
Maus Bocados|Cristiano Araújo|2013
Você Mudou (Making Love Out Of Nothing At All)|Cristiano Araújo|2011
Coração Apertado|Thaeme & Thiago|2014
O Que Acontece Na Balada|Thaeme & Thiago|2014
Eu Te Esperarei (Yo Te Esperaré)|Thaeme & Thiago|2014
Cafajeste|Thaeme & Thiago|2013
Deserto|Thaeme & Thiago|2013
Destino|Lucas Lucco|2014
Onde Nasce o Sol|Bruninho & Davi|2013
Uisminofai|Bruninho & Davi|2014
Se Namorar Fosse Bom|Bruninho & Davi|2012
Camionete Inteira|Conrado & Aleksandro|2010
Signos|Conrado & Aleksandro|2013
Lobos|Conrado & Aleksandro|2014
Tô Bebendo de Torneira|Conrado & Aleksandro|2010
Toda Sexy|Conrado & Aleksandro|2014
Lendas e Mistérios|Fred & Gustavo|2011
Então valeu|Fred & Gustavo|2011
Minha Vontade|Fred & Gustavo|2015
Ex Gordinha|Fred & Gustavo|2014
Dona do Meu Destino|Zé Henrique & Gabriel|2005
Solidão Dando Risada|Zé Henrique & Gabriel|2009
O Que Combina é Você|Zé Henrique & Gabriel|2009
Um Louco|Zé Henrique & Gabriel|2001
Instinto Animal|Zé Henrique & Gabriel|2002
Romance|Humberto & Ronaldo|2011
Lei do Desapego|Thiago Brava|2012
360 Arrocha do Poder|Thiago Brava|2012
Sinal Disfarçado|Zé Ricardo & Thiago|2015
Turbinada|Zé Ricardo & Thiago|2013
Barquinho|Grupo Tradição|2003
Casamento da Doralice|Grupo Tradição|2000
Coração Aberto|Marco Brasil|2009
Caipira de Fato|João Carreiro & Capataz|2012
Bruto Rústico e Sistemático|João Carreiro & Capataz|2005
Sonho de Caboclo|João Carreiro & Capataz|2012
O Que Essa Moça Fez Aqui|João Carreiro & Capataz|2012
Insana|Loubet|2014
Made In Roça|Loubet|2015
Tcc|Antony & Gabriel|2015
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
Deixa a Gente Quieto|João Bosco & Vinícius|2016
A Culpa É Nossa|Maiara & Maraisa|2022
Narcisista|Maiara & Maraisa|2023
É Proibido|Maiara & Maraisa|2026
Vai Lá|Maiara & Maraisa|2024
Última Saudade|Henrique & Juliano|2024
Pena Que Cê Já Namora|Marcos & Belutti|2026
Eu Era|Marcos & Belutti|2017
Liga pra minha saudade|Munhoz & Mariano|2025
Aconteceu de novo|Munhoz & Mariano|2024
Aquele Ex|Fernando & Sorocaba|2017
Só Não Divulga|Fernando & Sorocaba|2021
Bom Rapaz|Fernando & Sorocaba|2017
Toca Aquela|João Neto & Frederico|2026
Nega Véia|João Neto & Frederico|2023
Cê Acredita|João Neto & Frederico|2017
Pijama Amarelo|Guilherme & Santiago|2024
Tu Não Ama|Guilherme & Santiago|2024
Se Ele Soubesse|Guilherme & Santiago|2023
Raspão|Henrique & Diego|2016
Beijo Bom|Paula Fernandes|2018
Carona pra marte|Israel Novaes|2026
Ninguém Vai Sonhar|Israel Novaes|2024
Não é tudo isso|Israel Novaes|2025
Coisas Exotéricas|Maria Cecília & Rodolfo|2021
Flor De Maracujá|Maria Cecília & Rodolfo|2025
Tá Esperando O Quê|Maria Cecília & Rodolfo|2026
Pegada Que Desgrama|Naiara Azevedo|2017
Bonzinho Que Trai|Naiara Azevedo|2026
Quem Avisa Amiga É|Naiara Azevedo|2026
Avisa Que Eu Cheguei|Naiara Azevedo|2017
O que a gente é|Naiara Azevedo|2025
Olha Onde Eu Tô|Ana Castela|2025
É Que Eu Não Te Esqueci|Ana Castela|2026
Imagina o Trabalho|Ana Castela|2026
Arruma Um Bão|Israel & Rodolffo|2024
Bombonzinho|Israel & Rodolffo|2022
Perdoou Nada|Israel & Rodolffo|2022
Amnésia|Israel & Rodolffo|2026
Não, Mas Quase|Israel & Rodolffo|2025
Saudade Burra|Lauana Prado|2025
Sombra Desconhecida|Lauana Prado|2024
Pra Você Lembrar De Mim|Lauana Prado|2026
Amiga|Simone & Simaria|2022
Foi Pá Pum|Simone & Simaria|2020
Amor Mal Resolvido|Simone & Simaria|2016
Body Splash|Felipe Araújo|2024
Marrom De Sol|Felipe Araújo|2026
A Mala É Falsa|Felipe Araújo|2017
Amor Da Sua Cama|Felipe Araújo|2017
Espaçosa Demais|Felipe Araújo|2019
Saudade Proibida|Simone Mendes|2025
Cê Perdeu (Igual Eu)|Simone Mendes|2026
Me Ama Quando Bebe|Simone Mendes|2026
Direitos Iguais|Simone Mendes|2026
Eu Gosto Assim|Gustavo Mioto|2022
Princesa|Gustavo Mioto|2025
Anti-Amor|Gustavo Mioto|2017
Ilusão De Ótica|Matheus & Kauan|2025
Uma Galera Chora|George Henrique & Rodrigo|2026
De Copo Em Copo|George Henrique & Rodrigo|2017
Seu Oposto|George Henrique & Rodrigo|2016
Cuida da Sua Vida|George Henrique & Rodrigo|~2017
Tubarões|Diego & Victor Hugo|2025
Entregador de Flor|Diego & Victor Hugo|2019
Desbloqueado|Diego & Victor Hugo|2021
Moça Pra Casar|Diego & Victor Hugo|2026
Só Com Ela|Murilo Huff|2026
Saudade Estranha - Du Nada|Murilo Huff|2026
Veneno|Murilo Huff|2025
Foi Daquele Jeito|Thaeme & Thiago|2016
Posto 24h|Lucas Lucco|2018
Here Without You|Lucas Lucco|2026
Eu Nunca Fui|Lucas Lucco|2023
Carta pra Quem Vem Depois de Mim|Lucas Lucco|2025
Heaven|Lucas Lucco|2026
E Essa Boca Aí?|Bruninho & Davi|2017
Peguei, Pegava e Pegaria|Bruninho & Davi|2024
Bão Com Força|Conrado & Aleksandro|2019
A Dama da Noite|Fred & Gustavo|2016
Só Não Embaça Meus Forró|Humberto & Ronaldo|2026
Emocionou|Humberto & Ronaldo|2022
Dona Maria|Thiago Brava|2017
Nojo de Bebida - N.O.G.O|Thiago Brava|2026
Já que me ensinou a beber|Thiago Brava|2019
Dá preferência pra mim|Thiago Brava|2019
Quem É Seu Favorito|Zé Ricardo & Thiago|2018
Pra Ter o Seu Amor, Marca Evidente|Zé Ricardo & Thiago|2024
Roupa de Lua de Mel (Rodeio)|Marco Brasil|2024
Flash (Minha Mente)|Hugo & Guilherme|2026
Mal Feito|Hugo & Guilherme|2022
Mentirosa|Hugo & Guilherme|2024
Vazou Na Braquiara|Hugo & Guilherme|2024
Meu Número|Hugo & Guilherme|2022
Meu Celular Te Ama|Hugo & Guilherme|2026
HOLLYWOOD (Cena de Cinema)|Luan Pereira|2026
Não era love|Luan Pereira|2025
10 segundos|Luan Pereira|2026
Um palmo|Luan Pereira|2024
Moletom|Luan Pereira|2023
S de Saudade|Luíza & Maurílio|2019
Pode Sumir|Luíza & Maurílio|2020
Razão das Minhas Biritas|Luíza & Maurílio|2020
Cuida Bem de Você|Luíza & Maurílio|2020
Furando o Sinal|Luíza & Maurílio|2018
Nem a Pau|Yasmin Santos|2024
Para, Pensa e Volta|Yasmin Santos|2020
Saudade Nível Hard|Yasmin Santos|2018
Ciclo Vicioso|Yasmin Santos|2022
Principalmente Pessoas|Yasmin Santos|2023
Solteira De Corpo|Yasmin Santos|2025
As Bebê Não Quer Só Gin|Gabi Martins|2026
Errado Perfeito|Gabi Martins|2025
Neném|Gabi Martins|2018
O Amor e o Poder|Gabi Martins|2024
Decepção Amorosa|Day e Lara|2024
Premonição|Day e Lara|2024
Até Ex Duvida|Day e Lara|2016
Minas com Goiás|Day e Lara|2017
Eu Duvido|Guilherme & Benuto|2026
Quarto 67|Guilherme & Benuto|2025
Manda um Oi|Guilherme & Benuto|2023
Grau de Maluca|Guilherme & Benuto|2025
Sujeito Homem|Guilherme & Benuto|2024
Duas Três|Guilherme & Benuto|2023
Não Namora|Clayton & Romário|2026
Se Eu Te Perdoar|Clayton & Romário|2025
Opa Cadê Eu|Clayton & Romário|2025
Namorando Ou Não|Clayton & Romário|2023
Sei Tocar Violão|Clayton & Romário|2024
Ai Bebê|Zé Felipe|2026
Sua Boca Mente (You're Still The One)|Zé Felipe|2025
Roça Em Mim|Zé Felipe|2022
Bailão|Zé Felipe|2025
Ruim de Coração|Zé Felipe|2026
Minha Terapia|Léo Santana|2026
Desliza ("Ólhinho" No Corpinho)|Léo Santana|2025
Marquinha De Fitinha|Léo Santana|2025
Zona De Perigo|Léo Santana|2022
Posso Beijar Sua Boca|Léo Santana|2024
De Olho Nela|Léo Santana|2025
Cópia Proibida|Léo Foguete|2024
Alguns Defeitos|Léo Foguete|2026
Primeiro Eu|Léo Foguete|2026
Quem de Nós Dois|Léo Foguete|2025
É Hit|Léo Foguete|2025
Porta Mala|Os Parazim|2019
Concorrência|Os Parazim|2020
Último Pedido|Os Parazim|2020
Funk do Pai|Os Parazim|2020
Eu Não Sou Terapia|Danilo e Davi|2026
Não Mexe nas Minhas Gavetas|Danilo e Davi|2026
Apaga Apaga Apaga|Danilo e Davi|2024
Boneco de Pano|Danilo e Davi|2026
Mulher Nunca Foi Pra Menino|Danilo e Davi|2026
Singular|Loubet|2017
Muié brava|Loubet|2018
Muié, Chapéu e Butina|Loubet|2016
Barraco Vira Mansão|Loubet|2017
Gerente da Sicredi|Bruno & Barretto|2025
Texana 37|Bruno & Barretto|2026
Me Leva Pros Rodeios|Bruno & Barretto|2026
Os Cuiudo|Bruno & Barretto|2026
Bruto Memo|Bruno & Barretto|2018
Paredão Berra|Bruno & Barretto|2022
Bruto de Raça|Antony & Gabriel|2024
Ram Tchuuuu|Antony & Gabriel|2022
Do jeito que o caps gosta|Antony & Gabriel|2025
Chinelo de Prego|Antony & Gabriel|2024
Os guri da catequese|Antony & Gabriel|2025
Vai Cair Água|Diego & Arnaldo|2025
Desconhecido|Diego & Arnaldo|2024
Patrão|Diego & Arnaldo|2026
Vai Ter Rodeio Normal|Diego & Arnaldo|2026
O Brasil Que Eu Quero|Diego & Arnaldo|2026
Disk Recaída|Diego & Arnaldo|2025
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
Preciso Dizer Que Te Amo|Cazuza|1987
Codinome beija-flor|Barão Vermelho|~1984
Puro Êxtase|Barão Vermelho|1990
Alvorada Voraz|RPM|1986
A Cruz e a Espada|RPM|1985
Revoluções por Minuto|RPM|1985
Bete Balanço|Blitz|~1988
A Dois Passos Do Paraíso|Blitz|1994
Eu me amo|Ultraje a Rigor|1984
Rebelde sem causa|Ultraje a Rigor|1984
Zoraide|Ultraje a Rigor|1985
Refrão De Bolero|Engenheiros do Hawaii|1987
3 x 4|Engenheiros do Hawaii|1999
Primeiros Erros (Chove)|Capital Inicial|2000
I Saw You Saying|Raimundos|1995
Lugar Ao Sol|Raimundos|~1999
Sentimental|Los Hermanos|1999
Primavera|Los Hermanos|1999
O Vencedor|Los Hermanos|1999
1406|Mamonas Assassinas|1995
Chopis Centis|Mamonas Assassinas|1995
Teto de Vidro|Pitty|2003
Vamos Seguir|NX Zero|2014
Meu Bem|NX Zero|2015
Só Rezo|NX Zero|2006
Auto-reverse|O Rappa|2013
Partido Alto|Cássia Eller|1996
Eles|Cássia Eller|1992
Smells Like Teen Spirit|Cássia Eller|1998
All Star|Cássia Eller|2002
Ouro De Tolo|Raul Seixas|1973
Meu Amigo Pedro|Raul Seixas|1976
Luzes|Plebe Rude|~1985
Dias de luta|Ira!|2000
Você Não Serve Pra Mim|Ira!|1995
Bebendo Vinho|Ira!|1999
O Astronauta de Mármore (Starman)|Nenhum de Nós|1987
Você Vai Lembrar de Mim|Nenhum de Nós|1998
Amanhã ou Depois|Nenhum de Nós|1997
Sobre o Tempo|Nenhum de Nós|1990
Bete Morreu|Camisa de Vênus|1983
A Vida Tem Dessas Coisas|Ritchie|1983
Pelo Interfone|Ritchie|1983
Só Prá O Vento|Ritchie|1985
Menina Estranha|Restart|2011
Recomeçar|Restart|2010
Matemática|Restart|2011
Que País É Este|CPM 22|2018
Pra Sempre|CPM 22|2013
Balada Do Louco|Os Mutantes|1971
Panis Et Circenses|Os Mutantes|1968
Janaína|Biquini Cavadão|1998
Quando Eu Te Encontrar|Biquini Cavadão|1998
Quanto Tempo Demora um Mês|Biquini Cavadão|1998
Dani|Biquini Cavadão|1998
Outro lugar|Detonautas|2002
Você me faz tão bem|Detonautas|2006
Olhos certos|Detonautas|2002
Quando o sol se for|Detonautas|2002
O dia que não terminou|Detonautas|2004
O Retorno de Saturno|Detonautas|2008
Renata|Tihuana|2004
Bote Fé!|Tihuana|2003
Mulheres São De Vênus Os Homens São De Marte|Tihuana|2004
Tropa De Elite|Tihuana|2000
Carta aos Missionários|Uns e Outros|1988
Dias Vermelhos|Uns e Outros|1988
Me Chama|Lobão|1984
Corações Psicodélicos|Lobão|1984
Blá Blá Blá... Eu Te Amo (Rádio Blá)|Lobão|1987
Essa Noite, Não (Marcha a Ré em Paquetá)|Lobão|1989
Por Tudo Que For|Lobão|~1985
A Fórmula do Amor|Leo Jaime|1985
A Vida Não Presta|Leo Jaime|1985
Preciso dizer que te amo|Leo Jaime|~1985
Mensagem de Amor|Leo Jaime|~1985
Sinceramente|Cachorro Grande|2001
Dia Perfeito|Cachorro Grande|2004
Sexperienced|Cachorro Grande|2004
Você Não Sabe o Que Perdeu|Cachorro Grande|2005
Wuthering Heights|Angra|1993
Rebirth|Angra|2001
Carry On|Angra|1993
Bleeding Heart|Angra|2002
Nova Era|Angra|2001
Roots Bloody Roots|Sepultura|1996
Ratamahatta|Sepultura|1996
Territory|Sepultura|1993
Orgasmatron|Sepultura|1991
Slave New World|Sepultura|1993
Arise|Sepultura|1991
Desde Quando Você Se Foi|Fresno|2008
Alguém Que Te Faz Sorrir|Fresno|2006
Tentar De Novo e De Novo|Fresno|~2008
Polo|Fresno|2008
Uma Música|Fresno|2008
Paraíso Proibido|Strike|2007
Fluxo Perfeito|Strike|2012
O Jogo Virou|Strike|2007
A Tendência|Strike|2010
Morada|Forfun|2013
História de Verão|Forfun|2003
Sol Ou Chuva|Forfun|2008
Hidropônica|Forfun|2005
Cara Esperto|Forfun|2003
Horizontes|Gloria|2013
Pétalas|Gloria|2013
Bicho Do Mato|Gloria|2013
A Arte De Fazer Inimigos|Gloria|2013
Casa|Rosa de Saron|2025
Te Louvo em Verdade|Rosa de Saron|2008
Abrigo|Rosa de Saron|2026
O Sol da Meia Noite|Rosa de Saron|2009
Sem Você|Rosa de Saron|2005
Só por Ti Jesus|Rosa de Saron|2025
Acredita|Catedral|2014
Cotidiano|Catedral|2003
Chame A Deus|Catedral|2003
Sobre Muitas Coisas|Catedral|2003
Por Amor|Catedral|~2003
Canção Pra Você Viver Mais|Pato Fu|1998
Sobre o Tempo|Pato Fu|1991
Depois|Pato Fu|1999
Perdendo Dentes|Pato Fu|1999
Sanatório|Tianastácia|2001
Fora de Controle|Tianastácia|2004
Contexto|Planet Hemp|2000
Zerovinteum|Planet Hemp|1997
Me Odeie|Reação em Cadeia|2002
Quase Amor|Reação em Cadeia|1998
Infierno|Reação em Cadeia|2001
Os Dias|Reação em Cadeia|2006
Amor pra recomeçar|Frejat|2001
Segredos|Frejat|2001
Por Você|Frejat|2012
Homem não chora|Frejat|2001
Puro Êxtase|Frejat|2012
A Casa é Sua|Arnaldo Antunes|2011
Grão de Amor|Arnaldo Antunes|2009
Não Vou Me Adaptar|Arnaldo Antunes|2013
Socorro|Arnaldo Antunes|1998
Vilarejo|Arnaldo Antunes|2017
Surreal|Scalene|2025
Amanheceu|Scalene|2025
O Rio|Scalene|2020
Furta-Cor|Scalene|2019
Legado|Scalene|2015
Casa Aberta|Scalene|2019
Piloto Automático|Supercombo|2013
Amianto|Supercombo|2014
Bonsai|Supercombo|2016
Monstros|Supercombo|2016
Piseiro Black Sabbath|Supercombo|2025
Relentless Game|Far From Alaska|2015
Txananam|Far From Alaska|2026
Saudades do Tempo|Maneva|2009
Pisando Descalço|Maneva|2009
Seja Para Mim|Maneva|2017
Luz Que Me Traz Paz|Maneva|2012
O Destino Não Quis|Maneva|2015
Anunciação|Maneva|2020
Três reis|Rodox|2002
Beach Punx|Rodox|2003
Queda Livre|Dead Fish|2004
Você|Dead Fish|2004
A Urgência|Dead Fish|2004
Bem-Vindo Ao Clube|Dead Fish|2004
O Tempo|Móveis Coloniais de Acaju|2009
Vejo Em Teu Olhar|Móveis Coloniais de Acaju|2013
Sede de Chuva|Móveis Coloniais de Acaju|2013
Dois Sorrisos|Móveis Coloniais de Acaju|2011
Meu Sol|Vanguart|2013
Demorou Pra Ser|Vanguart|2013
Sente|Vanguart|2019
Se Tiver Que Ser Na Bala, Vai|Vanguart|2013
Vou Morar No Ar|Casa das Máquinas|1975
Uma Banda Made In Brazil|Made in Brazil|1978
Sob um Céu de Blues|Cascavelletes|~2015
As Cores|Cine|2009
Garota Radical|Cine|2009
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
A Viagem|Roupa Nova|1992
Aliança|Tribalistas|2003
É Você|Tribalistas|2002
Vilarejo|Tribalistas|2003
Carnavália|Tribalistas|2002
Depois|Marisa Monte|2011
Vilarejo|Marisa Monte|2006
Promete|Ana Vilela|2017
Que Sorte a Nossa|Ana Vilela|2018
Aindas|Ana Vilela|2017
Postura|IZA|2026
Meu talismã|IZA|2019
Fé|IZA|2022
Reggae Maranhão|IZA|2026
Nada Por Mim|Marina Lima|1985
O Chamado|Marina Lima|1993
Prá Rua Me Levar|Ana Carolina|1999
Encostar na Tua|Ana Carolina|1999
Rosas|Ana Carolina|1999
Felicidade|Seu Jorge|2015
Tive Razão|Seu Jorge|2003
Seu Olhar|Seu Jorge|2007
Amado|Vanessa da Mata|2006
Ainda Bem|Vanessa da Mata|2002
Nossa Canção|Vanessa da Mata|1999
Só Você e Eu|Vanessa da Mata|~2003
Quem Sabe Isso Quer Dizer Amor|Paulinho Moska|2015
A Idade do Céu|Paulinho Moska|2000
A Seta E O Alvo|Paulinho Moska|1997
Pavilhão de Espelhos|Roberta Sá|2011
Um Sonho a Dois|Roberta Sá|2013
Amanhã É Sábado|Roberta Sá|2015
Mais Alguém|Roberta Sá|2007
No Fundo Do Coração|Sandy & Junior|2000
Um Anjo Veio me Falar (Angel in my Heart)|Rouge|2003
Nunca Deixe de Sonhar (El Poder de los Sueños)|Rouge|2002
Brilha La Luna|Rouge|2003
Tangerina|Tiago Iorc|2019
Coisa Linda|Tiago Iorc|2015
Tudo que a fé pode tocar|Tiago Iorc|2022
Pode Se Achegar|Tiago Iorc|2019
Lisboa|Anavitória|2021
Pupila|Anavitória|2019
Geleira do tempo|Anavitória|2021
Fica|Anavitória|2017
CAJU|Liniker|2024
Charme|Liniker|2026
TUDO|Liniker|2024
Veludo marrom|Liniker|2024
Amor de Que|Pabllo Vittar|2019
Bad good|Pabllo Vittar|2026
Disk Me|Pabllo Vittar|2018
Êxtase|Guilherme Arantes|1978
Loucas Horas|Guilherme Arantes|1986
Amuleto|Tiê|2017
Mexeu comigo|Tiê|2017
Dois|Tiê|2009
Piscar o olho|Tiê|2011
Surreal|Luísa Sonza|2023
Sagrado Profano|Luísa Sonza|2023
Iguaria|Luísa Sonza|2023
Cachorrinhas|Luísa Sonza|2022
O Sol|Vitor Kley|2017
O Risco|Vitor Kley|2026
A Cura|Vitor Kley|2021
Morena|Vitor Kley|2018
Adrenalizou|Vitor Kley|2018
O Amor é o Segredo|Vitor Kley|2020
Ouvi Dizer|Melim|2017
Meu Abrigo|Melim|2017
Dois Corações|Melim|2016
Peça Felicidade|Melim|2016
Cabelo De Anjo|Melim|2020
Eu Feat. Você|Melim|2020
Deixa|Lagum|2015
Oi|Lagum|2015
Ninguém me ensinou|Lagum|2015
Será|Lagum|2015
As Desvantagens de Amar Alguém Que Mora Longe|Lagum|2025
Bem Melhor|Lagum|2015
Aurora|Jão|2026
Língua Particular|Jão|2026
Catedral|Jão|2026
Idiota|Jão|2021
Pilantra|Jão|2023
Literatura|Jão|2026
Deve ser horrível dormir sem mim|Manu Gavassi|2020
Planos Impossíveis|Manu Gavassi|2010
Áudio de desculpas|Manu Gavassi|2019
Garoto Errado|Manu Gavassi|2010
Ovelha Negra|Manu Gavassi|2023
Música secreta|Manu Gavassi|2019
Amor, Amor|Wanessa Camargo|2005
Não Resisto a nós Dois|Wanessa Camargo|2005
O Amor Não Deixa (Love Won'T Let Me)|Wanessa Camargo|2001
Tanta Saudade (Heaven Came Down)|Wanessa Camargo|2004
Um Dia... Meu Primeiro Amor (My Sweet Someday)|Wanessa Camargo|2002
A Dor Desse Amor|KLB|2000
Ela Não Está Aqui|KLB|2000
A Cada Dez Palavras|KLB|~2000
Olhar 43|KLB|2001
Por Amor|Br'oz|2017
Musa Do Verão|Felipe Dylon|2003
Deixa Disso|Felipe Dylon|2003
Uma Vez Mais|Ivo Pessoa|2005
Dois|Paulo Ricardo|~2005
Sonho Lindo|Paulo Ricardo|1999
Beautiful Girl|Paulo Ricardo|2005
O Verso|Paulo Ricardo|~2005
Pessoa|Dalto|1996
Muito Estranho (Cuida Bem De Mim)|Dalto|1982
Estrelar|Marcos Valle|1983
Palavras Tão Gentis|Marcos Valle|~2003
Coleção|Cassiano|1976
Primavera|Cassiano|1971
Olhos Coloridos|Sandra de Sá|1982
Retratos e Canções|Sandra de Sá|1986
Bye bye tristeza|Sandra de Sá|1988
Solidão|Sandra de Sá|1986
Não Vá|Sandra de Sá|1986
Speed Racer|Fernanda Abreu|1990
Rio 40 Graus|Fernanda Abreu|1992
Colombina|Ed Motta|~1990
Fora Da Lei|Ed Motta|~1990
Toc-Toc|Ed Motta|~1990
Daqui Pro Méier|Ed Motta|~1990
Manuel|Ed Motta|1990
Cada Um, Cada Um|Claudio Zoli|2001
Noite do Prazer|Claudio Zoli|2001
Búzios do Coração|Banda Uó|2013
Tô Na Rua|Banda Uó|2017
Sauna|Banda Uó|2015
Vânia|Banda Uó|2013
Sorte|Silva|2023
Preciso Dizer Que Te Amo|Silva|2023
Fica Tudo Bem|Silva|2018
Um Pôr do Sol Na Praia|Silva|2019
Beija Eu|Silva|2016
Lua Cheia|Marina Sena|2025
Numa Ilha|Marina Sena|2024
Por Supuesto|Marina Sena|2021
Desmitificar|Marina Sena|2025
Doçura|Marina Sena|2025
Bixinho|Duda Beat|2018
Chega|Duda Beat|2019
Nossa Chance|Duda Beat|2025
Nem um Pouquinho|Duda Beat|2021
Bédi Beat|Duda Beat|2018
Ligações de alma|Carol Biazin|2023
Real valor|Carol Biazin|2023
Dilemas da vida moderna|Carol Biazin|2025
Morrer de viver|Carol Biazin|2026
BH|Carol Biazin|2026
Só Rezo|Di Ferrero|2020
Céu Da Sua Boca|Di Ferrero|2019
Hoje O Céu Abriu|Di Ferrero|2020
Onde A Gente Chegou|Di Ferrero|2020
Me Espera|Sandy|2016
Areia|Sandy|2018
No Escuro|Sandy|2018
Meu Disfarce|Sandy|2018
Pra Me Refazer|Sandy|2018
Nosso Nó(s)|Sandy|2017
Te encontrar de novo|Vinny|1999
Heloisa mexe a cadeira|Vinny|1998
Bem Querer|Maurício Manieri|1999
Minha Menina|Maurício Manieri|1999
Classic|Maurício Manieri|~2000
Se Quer Saber|Maurício Manieri|2002
Carla|LS Jack|~2008
Sem Radar|LS Jack|~2008
Amanhã não se sabe|LS Jack|~2008
Uma carta|LS Jack|~2008
Papo De Jacaré|P.O. Box|1998
Tremendo Vacilão|Perlla|2000
Totalmente Demais|Perlla|2006
Jeová Jireh|Perlla|~2006
Eu Vou|Perlla|2006
De Todos Os Loucos Do Mundo|Clarice Falcão|2012
Eu Me Lembro|Clarice Falcão|2013
Oitavo Andar|Clarice Falcão|2012
Banho de Piscina|Clarice Falcão|2016
Monomania|Clarice Falcão|2012
De Janeiro a Janeiro|Roberta Campos|2000
Minha Felicidade|Roberta Campos|2015
Casinha Branca|Roberta Campos|2015
Miragem|Roberta Campos|2021
Leãozinho|Roberta Campos|2017
Não Olha Assim Pra Mim|OutroEu|2019
Oceana|OutroEu|2020
Ai de Mim|OutroEu|2017
Velha Infância|OutroEu|2019
Poema de Lágrimas|OutroEu|2017
Sonho|Atitude 67|2020
Saideira|Atitude 67|2018
Tão Linda|Atitude 67|2019
Aluno do Tempo|Atitude 67|2026
Uns 10|Atitude 67|2025
Mó Talento (Modo Turbo)|Atitude 67|2025
Embrasa|Vitão|2018
Café|Vitão|2019
Flores|Vitão|2020
Complicado|Vitão|2019
Te Liguei|Vitão|2018
Edredom|Vitão|2019
Espírito Santo|Priscilla Alcantara|2015
Uni-Duni-Tê|Trem da Alegria|1985
He-Man|Trem da Alegria|1986
Estátua|Xuxa|2003
Dirigindo meu carro (Driving in my car)|Xuxa|2003
Lua de Cristal|Xuxa|1990
Cinco Patinhos (Five Little Ducks)|Xuxa|2000
Vou de Táxi (Joe Le Taxi)|Angélica|1998
Fada Bela|Angélica|1996
Pop Pop|Eliana|1998
Xô Preguiça|Eliana|1998
Sopa|Palavra Cantada|1996
Lavar as Mãos|Palavra Cantada|2017
Tchibum da Cabeça ao Bumbum|Palavra Cantada|2011
Leãozinho|Palavra Cantada|2013
Alecrim|Palavra Cantada|1998
Fazendinha|Mundo Bita|2014
Fundo do Mar|Mundo Bita|2014
Viajar Pelo Safari|Mundo Bita|2014
Dinossauros|Mundo Bita|2014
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
Beira-Mar|Zé Ramalho|1997
Carta Ao Tom 74|Vinicius de Moraes|1974
Samba Em Preludio|Vinicius de Moraes|1963
Samba da bênção|Vinicius de Moraes|1963
Fé|Caetano Veloso|~1980
Flor de Tangerina|Alceu Valença|~1983
Sabiá|Alceu Valença|1996
Bicho de Sete Cabeças|Geraldo Azevedo|1994
Moça Bonita|Geraldo Azevedo|1984
Você Se Lembra|Geraldo Azevedo|1994
Chove Chuva|Jorge Ben Jor|1963
Me Chamando de Paixão|Jorge Ben Jor|1985
O Velho e a Flor|Toquinho|1971
Escravo Da Alegria|Toquinho|1980
O Caderno|Toquinho|1985
Balada de Gisberta|Maria Bethânia|~1979
As Canções Que Você Fez Pra Mim|Maria Bethânia|1993
Sorte|Gal Costa|1985
Garoto de Aluguel (Taxi Boy)|Fagner|2006
Chão de Giz|Fagner|2006
Admirável Gado Novo|Fagner|2006
Primavera nos dentes|Secos & Molhados|1973
Fala|Secos & Molhados|1973
Poema|Ney Matogrosso|1997
Sangue Latino|Ney Matogrosso|1977
Eu Quero É Botar Meu Bloco Na Rua|Ney Matogrosso|~1997
Espumas ao Vento|Ney Matogrosso|~1997
Yolanda (Yolanda)|Ney Matogrosso|1997
Esquadros|Adriana Calcanhotto|1992
Mentiras|Adriana Calcanhotto|1992
Metade|Adriana Calcanhotto|1992
Maresia|Adriana Calcanhotto|2000
Deus Me Proteja|Chico César|2008
Pensar Em Você|Chico César|1997
Sobradinho|Chico César|~1997
Alma|Zélia Duncan|2001
Enquanto durmo|Zélia Duncan|1994
Quase sem querer|Zélia Duncan|1994
Não vá ainda|Zélia Duncan|1994
Bola De Meia, Bola De Gude|14 Bis|1980
Canção Da América (Unencounter)|14 Bis|1979
Wave|João Gilberto|1977
Pra Que Discutir Com Madame?|João Gilberto|~1960
'S Wonderful|João Gilberto|1977
Diz Que Fui Por Ai|Nara Leão|1964
João E Maria|Nara Leão|~1964
Opinião|Nara Leão|1964
Na hora do almoço|Belchior|1971
Paisagem Da Janela|Lô Borges|1972
Trem De Doido|Lô Borges|1972
Clube da Esquina II|Flávio Venturini|1994
Céu de santo amaro|Flávio Venturini|~1992
Todo Azul do Mar|Flávio Venturini|1991
Saudade Da Bahia|Dorival Caymmi|1957
O Samba Da Minha Terra|Dorival Caymmi|1957
Retirantes|Dorival Caymmi|~1957
Lembra de Mim|Ivan Lins|1994
Noite Feliz|Ivan Lins|~1982
Deixa Eu Dizer|Ivan Lins|1974
Jack Soul Brasileiro|Lenine|1999
Simples Assim|Lenine|2015
Aquilo Que Dá no Coração|Lenine|2006
Meu Xamêgo|Lenine|~2002
Ai Que Saudade d'Ocê|Zeca Baleiro|2014
Envolvidão|Zeca Baleiro|2018
Telegrama|Zeca Baleiro|2002
Proibida Pra Mim (Grazon)|Zeca Baleiro|2000
Quase Sem Querer|Maria Gadú|2008
Lanterna dos Afogados|Maria Gadú|2010
Dona Cila|Maria Gadú|2007
Oração Ao Tempo|Maria Gadú|2011
Quando Fui Chuva|Maria Gadú|2010
All Star|Nando Reis|1995
Tá perdoado|Maria Rita|2007
Reza|Maria Rita|2018
Ainda É Tempo pra Ser Feliz|Maria Rita|~2007
O homem falou|Maria Rita|2007
A lista|Oswaldo Montenegro|1997
Outra Vez|Oswaldo Montenegro|~1983
Quando a Gente Ama|Oswaldo Montenegro|1980
Brasil pandeiro|Novos Baianos|1972
Mistério do Planeta|Novos Baianos|1972
Garota de Ipanema|Antônio Carlos Jobim|1997
Chega De Saudade|Antônio Carlos Jobim|1997
Tide|Antônio Carlos Jobim|1970
Eu Sei Que Vou Te Amar|Antônio Carlos Jobim|1997
Triste|Antônio Carlos Jobim|1974
Iolanda|Simone|1986
O Amanhã|Simone|1983
Idade do Céu|Simone|~1986
Clube Da Esquina 2|Nana Caymmi|~1992
Não Se Esqueça de Mim|Nana Caymmi|~1992
Só Louco|Nana Caymmi|~1992
Ponta de Areia|Nana Caymmi|~1992
Fé Cega, Faca Amolada|Beto Guedes|1975
Espelhos D' Água|Beto Guedes|~1979
Quando Te Vi (Till There Was You)|Beto Guedes|1984
Todo Azul do Mar|Boca Livre|~1972
Amor de Índio|Boca Livre|~1972
Bola de Meia, Bola de Gude|Boca Livre|~1972
Mistérios|Boca Livre|1972
Perigo|Zizi Possi|~1998
Asa Morena|Zizi Possi|~1998
O Amor Vem Pra Cada Um|Zizi Possi|~1998
Per Amore|Zizi Possi|~1998
Final Feliz|Jorge Vercillo|2000
Homem-Aranha|Jorge Vercillo|2002
Monalisa|Jorge Vercillo|2002
Que Nem Maré|Jorge Vercillo|2002
Ela Une Todas As Coisas|Jorge Vercillo|2007
Melhor Lugar|Jorge Vercillo|2002
Esperando Aviões|Vander Lee|2003
Contra o tempo|Vander Lee|2003
Onde deus possa me ouvir|Vander Lee|2003
Românticos|Vander Lee|2003
Um Sonho a Dois|Joanna|1986
Tô Fazendo Falta|Joanna|1999
Lugar Comum|Leila Pinheiro|~2010
Catavento E Girassol|Leila Pinheiro|1996
Te Faço um Cafuné|Mariana Aydar|2016
Espumas ao Vento|Mariana Aydar|2019
Onde Está Você|Mariana Aydar|2006
Preciso do Seu Sorriso|Mariana Aydar|2024
Deixa acontecer|Céu|~2011
Comadi|Céu|2011
Sangria|Céu|2016
Roda|Céu|2005
Grains de Beauté|Céu|2011
Só Sei Dançar Com Você|Tulipa Ruiz|2010
Dia a Dia, Lado a Lado|Tulipa Ruiz|2015
Efêmera|Tulipa Ruiz|2010
Dois Cafés|Tulipa Ruiz|2012
Às Vezes|Tulipa Ruiz|2010
Partilhar|Rubel|2018
Carta de Maria|Rubel|2025
Quando Bate Aquela Saudade|Rubel|2013
Medo Bobo|Rubel|2019
Grão de Areia|Rubel|2023
Só Nós Dois|Tim Bernardes|2019
Recomeçar|Tim Bernardes|2017
Ela|Tim Bernardes|2017
BB (Garupa de Moto Amarela)|Tim Bernardes|2022
Volta|O Terno|2016
Volta e meia|O Terno|2019
Pra sempre será|O Terno|2019
Felicidade|Marcelo Jeneci|2010
Pra Sonhar|Marcelo Jeneci|2010
O Melhor da Vida|Marcelo Jeneci|2013
Amor de Que|Marcelo Jeneci|2024
Ai Que Saudade de Oce|Marcelo Jeneci|2023
Velha e Louca|Mallu Magalhães|2011
Você Não Presta|Mallu Magalhães|2017
Tchubaruba|Mallu Magalhães|2008
Vai e Vem|Mallu Magalhães|2017
Olha Só, Moreno|Mallu Magalhães|2011
Janta|Marcelo Camelo|2008
Copacabana|Marcelo Camelo|2008
Tempo de Pipa|Cícero|2011
Açúcar ou adoçante?|Cícero|2011
Ensaio sobre ela|Cícero|2011
Pelo interfone|Cícero|2011
Pra Você Dar o Nome|5 a Seco|2007
Em Paz|5 a Seco|2007
Feliz pra Cachorro|5 a Seco|2007
Pensando Bem|5 a Seco|2018
Plano A|5 a Seco|~2007
Senhorita|Zé Geraldo|1981
Cidadão|Zé Geraldo|1979
Roque Santeiro|Sá & Guarabyra|~1991
Jesus Numa Moto|Sá, Rodrix & Guarabyra|2001
Nóis É Jéca Mais É Jóia|Xangai|1998
Ai que Saudade de Ocê|Elomar|~1969
Zum-Zum|Edu Lobo|1970
Beatriz|Edu Lobo|1983
Canto De Ossanha|Baden Powell|1966
Canto De Xangô|Baden Powell|1966
Tempo de Amor (Samba do Veloso)|Baden Powell|1966
Round About Midnight|Baden Powell|1966
Agua de beber|Astrud Gilberto|1951
Fly Me To The Moon|Astrud Gilberto|1964
How Insensitive|Astrud Gilberto|1965
Berimbau|Astrud Gilberto|1966
Manha de carnaval|Astrud Gilberto|1965
Magalenha|Sérgio Mendes|1992
Mas Que Nada|Sérgio Mendes|1966
Never Gonna Let You Go|Sérgio Mendes|1966
Fanfarra – Cabua-Le-Le|Sérgio Mendes|1992
Sá Marina|Wilson Simonal|1968
Se Você Pensa|Wilson Simonal|~1967
Tributo A Martin Luther King|Wilson Simonal|1967
Coisa de Louco|Wilson Simonal|~1967
Libertação|Elza Soares|~2003
O Tempo Não Para|Elza Soares|2018
Espumas ao Vento|Elza Soares|2003
Façamos (Vamos Amar)|Elza Soares|2002
Dura Na Queda|Elza Soares|2002
O Que É O Que É?|Gonzaguinha|1982
Nosso Amor|Gonzaguinha|~1981
O Homem Falou|Gonzaguinha|~1981
Não Dá Mais Pra Segurar (Explode Coração)|Gonzaguinha|1981
Comportamento Geral|Gonzaguinha|1973
Corsário|João Bosco|1981
A Nível De...|João Bosco|1982
O Bêbado e a Equilibrista|João Bosco|1983
Kid Cavaquinho|João Bosco|1977
Amigos Novos e Antigos|João Bosco|~1981
Pérola Negra|Luiz Melodia|1973
Negro gato|Luiz Melodia|1987
Codinome beija-flor|Luiz Melodia|1991
Magrelinha|Luiz Melodia|1973
Fadas|Luiz Melodia|1978
Verdade Chinesa|Emílio Santiago|1990
Saigon|Emílio Santiago|1989
Tudo Que Se Quer (All Ask I You)|Emílio Santiago|1993
Flamboyant|Emílio Santiago|1993
Demais (Yes, It Is)|Verônica Sabino|1998
Ne Me Quitte Pas|Maysa|1964
O Barquinho|Maysa|1964
Ouça|Maysa|1957
Meu Mundo Caiu|Maysa|1958
Naquela Mesa|Nelson Gonçalves|1974
A Volta do Boêmio|Nelson Gonçalves|1960
Fica Comigo Esta noite|Nelson Gonçalves|1974
As Rosas Não Falam|Nelson Gonçalves|~1974
Carinhoso|Orlando Silva|~1939
Bastidores|Cauby Peixoto|~1974
Até Quem Sabe|Cauby Peixoto|~1974
Não Há Mais Tempo|Ângela Maria|1964
Onde Anda Você|Ângela Maria|~1964
Samba do Arnesto|Adoniran Barbosa|1975
Trem Das Onze|Adoniran Barbosa|1974
Prova De Carinho|Adoniran Barbosa|1974
Bom Dia Tristeza|Adoniran Barbosa|1974
Pingos de Amor|Paulo Diniz|~1979
Como?|Paulo Diniz|~1979
Você Abusou|Antônio Carlos e Jocafi|1971
Que Tal um Samba?|MPB4|~1971
Falando De Amor|MPB4|~1971
Amigo É Pra Essas Coisas|MPB4|1970
Prêt-à-Porter de Tafetá|MPB4|~1971
Partido Alto|MPB4|1972
Tudo Que Voce Podia Ser|Quarteto em Cy|1972
Cavalo-Ferro|Quarteto em Cy|1972
Quando O Carnaval Chegar|Quarteto em Cy|1972
Meninos, Eu Vi|Quarteto em Cy|1997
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
De volta pro aconchego|Wando|~1980
Evidências|Wando|~1980
Garçon|Reginaldo Rossi|1987
A Raposa e as Uvas|Reginaldo Rossi|1982
Leviana|Reginaldo Rossi|2000
Seu Sentimento Já Morreu|Reginaldo Rossi|1998
Só Você|Fábio Jr.|1997
Quando Gira O Mundo|Fábio Jr.|1985
20 e Poucos Anos|Fábio Jr.|1979
É Preciso Dar Um Jeito, Meu Amigo|Erasmo Carlos|1971
Mais um Na Multidão|Erasmo Carlos|1968
Opanigê|Eduardo Araújo|~1967
Memórias|Renato e Seus Blue Caps|~1965
Se Você Soubesse|Renato e Seus Blue Caps|1973
Vou Tirar Você Desse Lugar|Odair José|1972
A Noite Mais Linda do Mundo|Odair José|1974
Eu Vou Rifar Meu Coração|Lindomar Castilho|1994
Si tú no estas|Rosana|1996
Pa ti no estoy|Rosana|~1987
Atalhos|Agepê|1985
Menina de cabelos longos|Agepê|1977
Aguenta Coracao|José Augusto|1980
Sábado|José Augusto|1987
A Minha Historia|José Augusto|1996
Sonho por Sonho|José Augusto|1990
O Que Eu Faço Amanhã|José Augusto|~1988
Alucinação|Amado Batista|1995
Folha Seca|Amado Batista|1984
Meu Ex-Amor|Amado Batista|1989
Serenata|Amado Batista|1978
Princesa|Amado Batista|1991
Separação|Amado Batista|1995
Nosso Juramento|Gilliard|~1982
Pouco a Pouco|Gilliard|1982
A Desconhecida|Fernando Mendes|1973
Você Não Me Ensinou A Te Esquecer|Fernando Mendes|1978
Cadeira De Rodas|Fernando Mendes|1975
O Por Do Sol|Fernando Mendes|1975
Última Canção|Paulo Sérgio|~1977
Não Creio Em Mais Nada|Paulo Sérgio|1970
Você Pode Me Perder|Paulo Sérgio|1977
No Dia Em Que Parti|Paulo Sérgio|1983
Brigas|Altemar Dutra|1966
Como Desejo Teu Amor (Como Deseo Ser Tu Amor)|Altemar Dutra|~1966
Não Se Vá (Tu T En Vas)|Agnaldo Timóteo|~1974
Deslizes|Agnaldo Timóteo|~1974
Você Vai Ver|Agnaldo Timóteo|~1974
Dona do Meu Mundo|Agnaldo Timóteo|~1974
Eu Nunca Mais Vou Te Esquecer|Moacyr Franco|1963
És Meu Amor (It's For You)|Jerry Adriani|1967
Indiferença|Jerry Adriani|~1967
Doce, Doce Amor|Jerry Adriani|~1967
Mar De Rosas|The Fevers|~1971
Vem Me Ajudar|The Fevers|1971
Por Causa de Você|The Fevers|~1971
Se Você Me Quiser|The Fevers|~1971
Alguém Na Multidão|Golden Boys|~1964
Pensando Nela|Golden Boys|~1964
O Milionário (The Millionaire)|Os Incríveis|1970
Marcas do Que Se Foi|Os Incríveis|~1970
Pobre Menina (Hang On Sloppy)|Leno e Lilian|~1969
Como Vai Você|Antônio Marcos|1969
Você Pediu E Eu Já Vou Daqui|Antônio Marcos|1969
Se Eu Pudesse Conversar Com Deus|Antônio Marcos|1969
Manhãs de setembro|Vanusa|1973
Pra Nunca Mais Chorar|Vanusa|1968
Sonhos|Peninha|~1979
Sozinho|Peninha|~1979
I Love You Baby|Adriana|1990
Meu Mel|Markinhos Moura|~1982
Saudade de Rosa|Bartô Galeno|1979
No Toca-Fita do Meu Carro|Bartô Galeno|1978
Máquinas Humanas|Bartô Galeno|1994
Só Lembranças|Bartô Galeno|1976
Porque Brigamos (I Am... I Said)|Diana|~1979
Fatalidade (Fatalitá)|Diana|~1979
Eu Sem Você (Por Que Te Vás)|Lilian|1978
A volta|Os Vips|~1962
Sonho de Ícaro|Byafra|1998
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
Naquela Mesa|Demônios da Garoa|~1959
A Loba|Alcione|2001
O que eu faço amanhã|Alcione|1998
Água de chuva no mar|Beth Carvalho|~1978
Se Você Jurar|Beth Carvalho|1979
Canto Das Três Raças|Clara Nunes|1976
O Mundo É Um Moinho|Cartola|1976
Alvorada|Cartola|1974
Onde a dor não tem razão C 1981|Paulinho da Viola|2013
Ame|Paulinho da Viola|1993
Lamento negro|Dona Ivone Lara|1982
Acreditar|Dona Ivone Lara|1997
Tendência|Dona Ivone Lara|1981
Já é|Jorge Aragão|2000
Do fundo do nosso quintal|Jorge Aragão|1999
Feirinha da Pavuna (Confusão de Legumes)|Jovelina Pérola Negra|1985
Sequestraram Minha Sogra|Bezerra da Silva|1991
Malandro Não Vacila|Bezerra da Silva|1994
Disparada|Jair Rodrigues|1974
A Voz Do Morro|Jair Rodrigues|1985
Súplica|João Nogueira|1979
Insensato Destino|Almir Guineto|1985
Todos os Pagodes|Almir Guineto|~1986
Conversa de Botequim|Noel Rosa|~1930
O Show Tem Que Continuar|Arlindo Cruz|2009
O Que É o Amor|Arlindo Cruz|2006
Será que é amor|Arlindo Cruz|2003
Chegamos Ao Fim|Arlindo Cruz|2009
Falador Passa Mal|Os Originais do Samba|1973
Amigo do Sol, Amigo da Chuva|Benito Di Paula|1984
Do Jeito Que A Vida Quer|Benito Di Paula|1976
Pé Na Areia|Diogo Nogueira|2016
Clareou|Diogo Nogueira|2015
Poder da Criação|Diogo Nogueira|2007
Se A Fila Andar|Diogo Nogueira|2016
Disritmia|Diogo Nogueira|2020
Clube do Samba|Diogo Nogueira|2011
Cabide|Mart'nália|2006
Namora Comigo|Mart'nália|2012
Pra Que Chorar|Mart'nália|2014
Coração Radiante|Mart'nália|2024
Nem Ouro, Nem Prata|Teresa Cristina|2007
Conversa de Botequim|Teresa Cristina|2018
Tudo Que eu Tenho|Teresa Cristina|2026
Pisa Como Eu Pisei|Teresa Cristina|2026
Fogueira de uma Paixão|Leci Brandão|2000
Valeu Demais|Leci Brandão|2000
Isso É Fundo de Quintal|Leci Brandão|1985
Barco a Vela|Leci Brandão|2000
Só quero te namorar|Leci Brandão|1993
Juízo Final|Nelson Cavaquinho|1973
Folhas Secas|Nelson Cavaquinho|1973
Expressão do Teu Olhar|Candeia|1977
Sou Mais o Samba|Candeia|1977
Vem Meu Grande Amor|Monarco|2012
Mel para Minha Dor|Roberto Ribeiro|~1979
Céu de Pudor Mar de Paixão|Roberto Ribeiro|~1979
A Grande Família|Dudu Nobre|1997
Tempo de Don Don|Dudu Nobre|2004
No Mexe Mexe, no Bole Bole|Dudu Nobre|1999
Posso Até Me Apaixonar|Dudu Nobre|1999
Favo de Mel|Dudu Nobre|2004
Além da Razão|Luiz Carlos da Vila|1999
Doce Refúgio|Luiz Carlos da Vila|1999
Chove e Não Molha|Elton Medeiros|1977
Disritmia|Casuarina|2009
É isso aí|Casuarina|2009
Canto de Ossanha|Casuarina|2009
Cabelos Brancos|Casuarina|2009
Ai! Que Saudades de Amélia|Ataulfo Alves|~1959
Retrato cantado de um amor|Reinaldo|1986
Já Não Arde|Reinaldo|~1997
Problema Emocional|Reinaldo|~1997
É tanta|Reinaldo|1997
Eu e a dor|Reinaldo|1997
Incompatibilidade De Gênios|Clementina de Jesus|1966
Marinheiro Só|Clementina de Jesus|1966
Cabô, Meu Pai|Moacyr Luz|2003
Ainda Bem|Xande de Pilares|2026
A Amizade É Tudo|Xande de Pilares|2026
Tá Escrito|Xande de Pilares|2014
Só Depois|Xande de Pilares|2022
Degradê|Xande de Pilares|2025
Muito Romântico|Xande de Pilares|2023
Senzala e Favela|Wilson das Neves|~2009
O Samba É Meu Dom|Wilson das Neves|1996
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
Vida Cigana|Raça Negra|2000
Pura Adrenalina|Belo|2007
Desse Jeito é Ruim pra Mim|Belo|2008
Pra Ver O Sol Brilhar|Belo|2002
Eternamente Feliz|Art Popular|2003
Sem Abuso|Art Popular|2003
Em Busca Da Minha Sorte|Thiaguinho|~2012
Conselho|Grupo Revelação|2013
Tu Mandas No Meu Coração|Os Travessos|1997
Sonhos e Planos (Sou Eu)|Os Travessos|2013
Quando a Gente Ama|Os Travessos|1997
Volta Pra Ela|Eliana de Lima|1994
Minha Preta|Katinguelê|~1996
Recomeçar|Katinguelê|~1996
Só Você Pode Me Fazer Feliz|Os Morenos|2002
Amor de Verão|Os Morenos|1997
Beijo Geladinho|Negritude Junior|1994
Jeito De Seduzir|Negritude Junior|1994
Farol Das Estrelas|Soweto|1999
Fora de Moda|Soweto|~1999
Voltei|Molejo|2014
Fechadão Com O Amor|Mumuzinho|2026
Ela Gosta De Pagodeiro|Mumuzinho|2026
Coração De Pedra|Mumuzinho|2025
Em Qualquer Cama|Mumuzinho|2025
O Que Eu Faço Amanhã|Ferrugem|2026
Além da Cama|Ferrugem|2026
Sufoco|Ferrugem|2026
Faz Uma Loucura Por Mim|Ferrugem|2026
Foguete|Péricles|2025
Camuflagem|Péricles|2026
Falta de Amor|Péricles|2026
Final De Tarde|Péricles|2013
Investigador (Sem Coração)|Turma do Pagode|2026
Duvido|Turma do Pagode|2024
Deixa em Off|Turma do Pagode|2016
Print do Wi-Fi|Turma do Pagode|2026
Perdas e Danos|Sorriso Maroto|2012
Não Mereço Ser Amante|Sorriso Maroto|2013
Ela|Sorriso Maroto|2012
Sinais|Sorriso Maroto|2009
Saudade Arregaça|Pixote|~2008
Vida e Mô|Pixote|~2008
Morango do Nordeste|Karametade|2000
Toda Mulher|Karametade|1997
Dandá|Karametade|1997
Nunca Vou Deixar Você|Karametade|1999
Não Sei Se Te Aceito|Karametade|1999
Pra ser feliz|Gustavo Lins|2003
Pra Não Dar Bandeira|Gustavo Lins|2006
Eu te amo|Kiloucura|1999
Eu e Ela|Grupo Raça|1994
Pura Emoção|Grupo Raça|1997
Sou do Sereno|Grupo Raça|1992
Além Do Céu|Grupo Raça|1997
Jura Pra Mim|Razão Brasileira|~1998
Eterno Amor|Sampa Crew|1990
O Anjo e a Flor|Sampa Crew|2002
Mesmo Assim|Sampa Crew|1994
Nasci pra Te Amar|Sampa Crew|1999
Amor Virtual|Sampa Crew|2001
Minha Estrela Perdida|Jeito Moleque|~2005
Vou Esquecer os Dois|Jeito Moleque|~2005
A Amizade É Tudo|Jeito Moleque|2005
Sobrenatural|Jeito Moleque|1988
Sem Radar|Jeito Moleque|2006
Não Tem pra Ninguém|Jeito Moleque|2005
Eu Sei de Cor|Inimigos da HP|2026
Pra Sempre Com Você|Inimigos da HP|2026
Bons Momentos|Inimigos da HP|2004
Pense em Mim|Inimigos da HP|2026
Pega pega|Imaginasamba|2019
Pretexto|Imaginasamba|2015
Me assume ou me esquece|Imaginasamba|2013
Perfeição|Imaginasamba|2013
Bem Querer|Imaginasamba|2025
Quem É Esse Cara?|Imaginasamba|2003
Patricinha de Olho Azul|Bom Gosto|2007
Curtindo a Vida|Bom Gosto|2007
Magoou, Abusou|Bom Gosto|2025
Jeito Carinhoso|Bom Gosto|2015
Pode Me Esquecer|Bom Gosto|2023
Patricinha do Olho Azul|Bom Gosto|2013
Ligando os fatos|Pique Novo|2018
Uma Estrela|Pique Novo|2014
No meu Olhar|Pique Novo|2011
Se Eu Não Te Amasse Tanto Assim|Pique Novo|2022
Pelúcia|Pique Novo|2018
Chega De Sofrer|Pique Novo|1999
Fica|Tá na Mente|2009
Dorme Com Deus|Tá na Mente|2018
Não Há Limites|Tá na Mente|2012
Distante do Seu Mundo|Tá na Mente|2017
Fato Consumado|Tá na Mente|2012
Áudio Acelerado|Tá na Mente|2024
Tem Amor|Dilsinho|2026
Diferentão|Dilsinho|2022
Fica Light|Dilsinho|2024
O Que Eu Faço Agora?|Dilsinho|2025
Sou Pagodeiro (Love Yourself)|Dilsinho|2024
Péssimo Negócio|Dilsinho|2018
Vitamina C|Suel|2024
Me Assume Ou Me Esquece|Suel|2023
Tomara|Suel|2024
Tempestade|Suel|2026
Uma Bebê Dessa|Suel|2025
Com Você Tô Completo|Suel|2025
Teu Segredo|Vou pro Sereno|2019
Já Tentei|Vou pro Sereno|2020
Nada pra Fazer|Vou pro Sereno|2018
O Bem|Vou pro Sereno|2019
Trapaças do Amor|Vou pro Sereno|2018
Quero Mais|Vou pro Sereno|2018
Manda Áudio|Di Propósito|2019
Museu|Di Propósito|2026
Nocaute|Di Propósito|2026
Fala Mal de Mim|Di Propósito|2023
Tchau, Amor!|Di Propósito|2024
Pena|Di Propósito|2026
Pode Ficar Com a Razão|Marvvila|2025
Instinto|Marvvila|2025
ABC do Sofrimento|Marvvila|2026
Foto|Marvvila|2025
A Pagodeira|Marvvila|2021
Moça|Tiee|2022
Lugarzinho|Tiee|2020
Eu Lembro de Tudo|Tiee|2026
Amo A Sua Filha|Tiee|2023
Modo Avião|Tiee|2018
Quem Não Conhece Tá Sem Internet|Tiee|2026
Eu Não Vou Voltar|Doce Encontro|2026
Alucinado|Doce Encontro|2016
Temperatura Alta|Doce Encontro|2026
After|Doce Encontro|2026
Lugares proibidos|Doce Encontro|2007
Encaixe Perfeito|Swing & Simpatia|2004
Insensível|Swing & Simpatia|2006
Coisa Complicada|Swing & Simpatia|2006
Toda Noite - Eu e Você|Swing & Simpatia|1998
Me Redimir - Por Quê?|Swing & Simpatia|2004
Minando|Vitinho|2026
Sexto Sentido Quebrado|Vitinho|2026
Vai Que Cola|Vitinho|2021
Sobrenome|Vitinho|2019
Não Me Vejo Sem Você|Vitinho|2022
Iceberg|Vitinho|2026
Fatalmente|Rodriguinho|2016
Eu Faço o Quê|Rodriguinho|2026
Faz Parte|Rodriguinho|2018
Tô Te Filmando (Sorria)|Rodriguinho|2017
Aonde Eu Aperto Pra Voltar|Rodriguinho|2026
Nem Aí|Rodriguinho|2016
Fica com Deus|Yan|2025
Textão|Yan|2024
Não Volta Pra Mim|Yan|2025
A Gente Separou|Yan|2026
Você Virou Saudade|Alexandre Pires|2019
Só por um Momento|Alexandre Pires|2008
Eu Esqueço|Alexandre Pires|2025
Temporal de Amor|Alexandre Pires|2025
Sai da Minha Aba (Bicão)|Alexandre Pires|2008
Alívio Passageiro|Alexandre Pires|2023
Coragem|Grupo Clareou|2024
Castelo De Um Quarto Só|Grupo Clareou|2026
Só Penso no Lar|Grupo Clareou|2014
Marra de Durão|Grupo Clareou|2020
Posso Te Chamar de Mô|Grupo Clareou|2018
Vício de Amor|Grupo Clareou|2020
Pretinho Carente|Netinho de Paula|2025
Sexta-Feira|Netinho de Paula|2022
Beijo Geladinho|Netinho de Paula|2017
Brilho de Cristal|Netinho de Paula|2021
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
Príncipe Malvado|Psirico|2026
Mulher Brasileira|Psirico|2017
Cavaquinho Descaradinho|Psirico|2026
Molen-Molen|Psirico|2024
Faraó|Margareth Menezes|2003
Colorir Papel|Jammil e Uma Noites|2005
Menina|Netinho|1993
Reimaginário|Claudia Leitte|2026
Agradece|Claudia Leitte|2021
Falando Sério|Claudia Leitte|2009
Baldin de Gelo|Claudia Leitte|2017
Amor Perfeito|Babado Novo|2002
Selva Branca|Luiz Caldas|~1987
Swing Da Cor|Banda Beijo|1998
Bate Lata|Banda Beijo|2000
Peraê|Banda Beijo|1998
A Luz De Tieta|Timbalada|~1995
Tchutchuca Maromba|Tchakabum|~1999
Aviao|Tchakabum|1999
Ula Ula|Parangolé|2026
Perna Bamba|Parangolé|2023
Mostra Que Cê Sabe|Parangolé|2026
Tapa Tapa|Parangolé|2025
Banho De Chuveiro|Terra Samba|1999
Na Manteiga|Terra Samba|~1997
Vem Neném|Harmonia do Samba|2010
Desafio|Harmonia do Samba|2010
Agachadinho|Harmonia do Samba|2010
Nossa Paradinha|Harmonia do Samba|2010
Meus Sentimentos|Harmonia do Samba|2010
O Que É Que Essa Nega Quer|Harmonia do Samba|2014
Vai Sacudir, Vai Abalar|Banda Cheiro de Amor|1996
A Dança Da Sensual|Banda Cheiro de Amor|1997
Doce Obsessão|Banda Cheiro de Amor|1992
Aviãozinho|Banda Cheiro de Amor|1997
Caras E Bocas|Banda Cheiro de Amor|1999
Sapo Cai|Carlinhos Brown|~2010
Vc, o Amor e Eu|Carlinhos Brown|2013
Tantinho|Carlinhos Brown|2010
Ararinha|Carlinhos Brown|~2010
Carlito Marron|Carlinhos Brown|2003
Porto Seguro|Durval Lelys|2016
Não Tem Lua|Durval Lelys|2018
Não Precisa Mudar|Durval Lelys|2018
Corpo Moreno|Durval Lelys|2016
Parará|Tomate|2011
Anjo Bom|Tomate|2011
Na Boquinha da Garrafa|Companhia do Pagode|1995
Que bloco é esse?|Ilê Aiyê|1989
Raimunda|Gang do Samba|1996
Chame Gente|Armandinho Dodô & Osmar|2000
Lindo Balão Azul|Moraes Moreira|1982
Só Pensa Naquilo|Moraes Moreira|~1982
Sempre Cantando|Moraes Moreira|1975
Sintonia|Moraes Moreira|1986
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
Petrolina Juazeiro|Dominguinhos|~1985
Feira de Mangaio|Dominguinhos|~1985
De volta pro aconchego|Dominguinhos|1989
Disparada|Elba Ramalho|~1985
Oh! Chuva|Falamansa|2000
Um Anjo do Céu|Rastapé|2000
Pequenininha - Até Mais Vê|Rastapé|2000
Ain't No Sunshine|Sivuca|1973
Morena Tropicana|Trio Nordestino|1997
Razões|Mastruz com Leite|2003
A Praia|Mastruz com Leite|~1996
Tareco e Mariola|Petrúcio Amorim|2003
Hoje à Noite "Alone"|Calcinha Preta|2003
Agora Estou Sofrendo|Calcinha Preta|2003
Dois Amores, Duas Paixões|Calcinha Preta|2003
Quem Ama Cuida|Aviões do Forró|2009
Mulher Doideira|Aviões do Forró|2003
Se Não Valorizar|Aviões do Forró|2011
Coração|Aviões do Forró|2003
Eu Não Vou Mais Chorar|Aviões do Forró|2003
Fonte de Desejos|Lairton e Seus Teclados|2016
Mega Sena|Pablo|2020
Tomara|Pablo|2012
Pecado de amor|Pablo|2013
Bilu Bilu|Pablo|2014
Agora|Pablo|2014
Principe Encantado|Banda Calypso|2002
Me Telefona|Banda Calypso|2003
Chamo por Você|Banda Calypso|2004
Esquema Preferido|Os Barões da Pisadinha|2020
Já Que Me Ensinou a Beber|Os Barões da Pisadinha|2018
Zero Saudade|Os Barões da Pisadinha|2021
Lembrei de Nós|João Gomes|2025
Beija Flor|João Gomes|2025
Arriadin por Tu|João Gomes|2024
Traidor|Zé Vaqueiro|2026
Menina De Lua|Zé Vaqueiro|2026
DNA do Mato|Zé Vaqueiro|2025
Melatonina|Zé Vaqueiro|2026
Acontece|Tarcísio do Acordeon|2026
Proteção de Tela|Tarcísio do Acordeon|2021
Rolê|Tarcísio do Acordeon|2021
Amando Você|Tarcísio do Acordeon|2022
Meu Sonho|Tarcísio do Acordeon|2021
Devagarinho|Wesley Safadão|2026
Baile do W|Wesley Safadão|2026
Timidez|Cavalo de Pau|1993
Nosso Caso de Amor|Cavalo de Pau|1993
Estrelinha do Céu|Cavalo de Pau|1998
Brincar de Amar|Cavalo de Pau|1994
Passos na Areia|Cavalo de Pau|1994
Porque Não Vê|Limão com Mel|2004
Pra Sempre (Lost In Love)|Limão com Mel|2002
E Tome Amor|Limão com Mel|2004
Vivendo de Solidão|Limão com Mel|2006
Fantasias|Limão com Mel|1998
Espumas ao Vento|Flávio José|1997
Meu Cenário|Flávio José|2003
Filho do Dono|Flávio José|1996
Tareco & Mariola|Flávio José|1995
A Natureza das Coisas|Flávio José|2004
Cavaleiro Alado|Alcymar Monteiro|1991
Confidências|Jorge de Altinho|2006
Rio Una|Jorge de Altinho|2014
Lembrança De Um Beijo|Santanna O Cantador|2003
Mensageiro Beija-Flor|Santanna O Cantador|2004
Me Dá Meu Coração|Santanna O Cantador|2002
Ana Maria|Santanna O Cantador|2002
Caboclo Sonhador|Maciel Melo|2003
Dama de Ouro|Maciel Melo|2005
Preciso do Teu Sorriso|Trio Virgulino|2001
Frevo Mulher|Trio Virgulino|2025
Nosso Xote|Bicho de Pé|2000
Que seja|Bicho de Pé|2008
Eu Só Quero Um Xodó|Bicho de Pé|2012
O Sol, A Lis, E O Beija-Flor|Circuladô de Fulô|2001
Tudo Azul|Circuladô de Fulô|2001
Forró do xenhenhém|Forróçacana|2005
Severina xique xique|Forróçacana|2005
Amo Você Quero Te Ter|Solteirões do Forró|2014
Perdoa-Me|Solteirões do Forró|2024
Tic Tic Bum|Solteirões do Forró|2024
Ligação a Cobrar|Solteirões do Forró|2024
A Gente Briga, a Gente Chora|Solteirões do Forró|2024
Diga Sim pra Mim|Desejo de Menina|2008
Sorte|Desejo de Menina|2005
Beijos, Blues e Poesia|Desejo de Menina|2015
Só pra Você|Desejo de Menina|2015
Nada É para Sempre|Desejo de Menina|2015
Vida Vazia|Desejo de Menina|2005
Amor Ou Amizade|Gatinha Manhosa|2004
Isso É Imortal|Gatinha Manhosa|2004
Meu Destino é Te Amar|Gatinha Manhosa|~2004
Pétalas Neon|Noda de Caju|2002
Lindos Momentos|Noda de Caju|1997
Meu Vício|Noda de Caju|1997
Magia Branca|Noda de Caju|2001
Sem Você|Noda de Caju|2005
Planeta de Cores|Cavaleiros do Forró|~2012
Alô|Cavaleiros do Forró|2003
Outro Patamar|Cavaleiros do Forró|~2012
Não Pegue Esse Avião|Cavaleiros do Forró|2004
Um Brinde|Cavaleiros do Forró|~2012
A Vontade Que Eu Tenho|Cavaleiros do Forró|2004
A Mais Amada Do Brasil|Xand Avião|2026
Não é o Lugar, é a Pessoa|Xand Avião|2025
Quantas Bocas|Xand Avião|2024
Hoje Não|Xand Avião|2025
Saudade do Carai|Mari Fernandez|2025
Telefone Sem Fio|Mari Fernandez|2026
Página De Ex|Mari Fernandez|2018
Comunicação Falhou|Mari Fernandez|2022
Choro, Gelo e Gin|Mari Fernandez|2018
Love Absurdo|Mari Fernandez|2023
Aproveita Que Eu Tô Brigado|Nattan|2026
Última Noite|Nattan|2024
Homem É Homem, Moleque É Moleque|Nattan|2025
Love Gostosinho|Nattan|2022
Eu Tô Querendo De Novo|Nattan|2026
Vacilona|Nattan|2024
Cama Embrasa|Felipe Amorim|2023
Greve de Beijo|Felipe Amorim|2025
Teus Sinais|Felipe Amorim|2023
Amor Traumatizado|Felipe Amorim|2025
Tentação|Felipe Amorim|2023
Faz Teu Nome|Felipe Amorim|2024
Acaso|Vitor Fernandes|2020
Vou falar que não quero|Vitor Fernandes|2021
Roxinho|Vitor Fernandes|2020
Saudade e Solidão|Vitor Fernandes|2021
Toque Carinhoso|Vitor Fernandes|2021
Será que Dá Certo|Vitor Fernandes|2021
Espumas Ao Vento|Raí Saia Rodada|2023
Diga Pra Mim (Philosopher)|Raí Saia Rodada|2023
A Vida Tem Dessas Coisas|Raí Saia Rodada|2023
Bebe e Vem Me Procurar|Raí Saia Rodada|2019
Filho do Mato|Raí Saia Rodada|2018
Me Fala Qual Necessidade|Henry Freitas|2025
Clima de Verão|Henry Freitas|2026
Match Perfeito|Henry Freitas|2024
Superfantasticamente (Superfantastico)|Henry Freitas|2025
Verãozão (Tá Calor)|Henry Freitas|2025
Tarde Demais|Dorgival Dantas|2014
Coração|Dorgival Dantas|2014
Paixão Errada|Dorgival Dantas|2014
Me Dá um Beijo|Dorgival Dantas|2014
Passei a Noite No Forró|Dorgival Dantas|2019
Deus Me Proteja|Frank Aguiar|2004
Prenda (Tô Feito Um Bode)|Frank Aguiar|2005
Meu Vício É Você|Zezo|2002
Pra Não Pensar em Você|Zezo|~2003
Tigresa|Zezo|~2003
Naquela Mesa|Zezo|2004
Tortura de Amor|Zezo|~2003
Decida|Zezo|~2003
Se Você Não Vale a Pena|Forró do Muído|2008
Tá Com Medo De Amar, é?|Forró do Muído|2008
Peba na pimenta|Marinês|~1979
Homem Com H|Os 3 do Nordeste|~1979
Pra virar Lobisomen|Os 3 do Nordeste|~1979
Voando Pro Pará|Joelma|2016
Cumbia do Amor|Joelma|2020
Príncipe Encantado|Joelma|2022
Dançando Calypso|Joelma|2019
Passe de Mágica|Joelma|2025
Se Mancol|Companhia do Calypso|2002
Ânsia|Companhia do Calypso|2002
Tchic Bum|Companhia do Calypso|2002
Zap Zum|Companhia do Calypso|2002
Rubi|Banda Djavu|2009
Me Libera|Banda Djavu|2009
Lábios Divididos|Banda Djavu|2009
Até Mais Ver|Waldonys|2007
Fala Comigo (Alô)|Léo Magalhães|2014
Vem Fazer Amor Comigo|Léo Magalhães|2014
Oi|Léo Magalhães|2017
Meu Amor Voltou|Léo Magalhães|2014
Dois Amigos (20 Anos)|Léo Magalhães|2025
O Cara Errado|Léo Magalhães|2013
Pilantra e Meio|Eric Land|2024
Na Imaginação|Eric Land|2025
Chorei na Vaquejada|Eric Land|2023
Vem Desestressar|Eric Land|2024
Imagine a Cena|Eric Land|2021
Diferente De Você|Iguinho e Lulinha|2026
Eu e Você|Iguinho e Lulinha|2023
Isso É Vaquejada|Iguinho e Lulinha|2026
Pilantrou|Iguinho e Lulinha|2024
Marra De Bandida|Iguinho e Lulinha|2025
Carinha de Neném|Japãozin|2021
Pião de Vida Louca|Japãozin|2023
Vida Loka Também Ama|Japãozin|2023
Escola Proibida|Japãozin|2023
Toque Toque DJ|Japãozin|2023
Bagaceiro Raiz|Japãozin|2023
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
Tudo Vai Dar Certo|Natiruts|~2005
A Sombra da Maldade|Cidade Negra|1998
Não basta ser rasta|Tribo de Jah|1996
Azul da cor do mar|Tribo de Jah|1999
Além do véu de Maya|Tribo de Jah|2000
Oh Chuva|Planta & Raiz|2010
Eu Tive um Sonho|Planta & Raiz|2023
Filho do Leão|Planta & Raiz|2017
Rasta Business|Planta & Raiz|2021
Só Agradece|Planta & Raiz|2021
Outra Vida|Armandinho|2006
Analua|Armandinho|2004
Sol Loiro|Armandinho|2006
Asas|Maskavo|2002
Mais Linda|Maskavo|2002
Rumo ao Sul|Maskavo|2000
Folhas Secas|Maskavo|2002
Muito Orgulho, Meu Pai|Gabriel O Pensador|~1997
Cachimbo da Paz 2|Gabriel O Pensador|~1997
O Chefe II (Se Eles Dizem)|Racionais MC's|~2002
Ilusão|Racionais MC's|~2002
CB (Sangue Bom)|Marcelo D2|2003
1967|Marcelo D2|1998
Você Diz Que O Amor Não Dói|Marcelo D2|2013
Hoje Cedo|Emicida|2013
Us memo preto zica|Emicida|2025
A cor púrpura|Emicida|2026
A mema praça|Emicida|2025
Subirusdoistiozin|Criolo|2011
Esquiva da Esgrima|Criolo|2014
Algoritmo Íntimo|Criolo|~2012
Grajauex|Criolo|2011
Muleque De Vila|Projota|2016
Ela Só Quer Paz|Projota|2016
A Rezadeira|Projota|2014
Oh Meu Deus|Projota|2017
Um Bom Lugar|Sabotage|2000
No Brooklin|Sabotage|2000
Respeito É pra Quem Tem|Sabotage|2000
Na Zona Sul|Sabotage|2000
Mais Que Desejo|Ponto de Equilíbrio|~2006
Ponto de Equilíbrio|Ponto de Equilíbrio|2006
Aonde Vai Chegar (Coisa Feia)|Ponto de Equilíbrio|2006
Jah Jah Me Leve|Ponto de Equilíbrio|2006
Árvore do Reggae|Ponto de Equilíbrio|2001
Meu Lugar|Onze:20|2012
Pra Você|Onze:20|2013
Não Vai Voltar|Onze:20|2012
Te Roubar pra Mim|Onze:20|2014
Sem Medo de Amar|Onze:20|2014
O Problema É Que Cê Sabe|Onze:20|2020
Saber Voar|Chimarruts|2004
Pra Ela|Chimarruts|2002
Iemanjá|Chimarruts|2002
Brisa Positiva|Chimarruts|2004
Do Lado de Cá|Chimarruts|2010
Versos Simples|Chimarruts|2004
Árvore|Edson Gomes|~2001
Serpente|Edson Gomes|2001
Fala Só de Amor|Edson Gomes|~2001
Barrados|Edson Gomes|~2001
Perdido de Amor|Edson Gomes|~2001
Anjo Bom|Adão Negro|2007
Nem Pensar em Duvidar|Adão Negro|2017
Adão Negro|Adão Negro|2005
Reggae, Me Leve|Adão Negro|2015
Eu Piro Quando Você Passa|Diamba|2017
Tudo Nos É Dado (Só Nos Falta Fé)|Mato Seco|2006
Navegantes da Ilusão|Mato Seco|2004
Brilho Oculto|Mato Seco|2004
Raiz Forte|Mato Seco|2009
Mato Seco "Resistência"|Mato Seco|2006
O Trem|RZO|1998
O Mensageiro|RZO|2003
Rolê na Vila|RZO|2003
A Lei|RZO|2014
Paz Interior|RZO|2014
Bilhete 2.0|Rashid|2017
Pipa Voada|Rashid|2020
Sobrou Silêncio|Rashid|2019
YOWA|Rashid|2026
Sem Graça|Haikaiss|2014
Raplord|Haikaiss|2017
Pra Te Convencer|Haikaiss|2020
A Praga|Haikaiss|2016
Má-Temática|Haikaiss|2019
De Longe|Haikaiss|2014
Solto|Djonga|2018
Melhor que ontem|Djonga|2025
Procuro Alguém|Djonga|2020
Junho de 94|Djonga|2018
5 da manhã|Djonga|2023
Dá pra ser?|Djonga|2021
Músicas de amor nunca mais|BK'|2022
Amanhecer|BK'|2022
Só me ligar|BK'|2022
Só Quero Ver|BK'|2025
Planos|BK'|2018
Mon Amour|Baco Exu do Blues|2026
20 Ligações|Baco Exu do Blues|2022
Flamingos|Baco Exu do Blues|2018
Me Desculpa Jay Z|Baco Exu do Blues|2018
Hotel Caro|Baco Exu do Blues|2022
Samba in Paris|Baco Exu do Blues|2022
Isso Que É Vida|Filipe Ret|2015
Da Onde Eu Venho|Filipe Ret|2024
Rap da Lealdade|Filipe Ret|2026
Ilusão|Filipe Ret|2019
Não Desista Agora|Filipe Ret|2021
Carta Pra Amy|Black Alien|2019
Que Nem o Meu Cachorro|Black Alien|2019
Vai Baby|Black Alien|2019
Babylon By Gus|Black Alien|2004
Take Ten|Black Alien|2019
O Vagabundo e a Dama|Oriente|2011
Praia do Rosa|Oriente|2018
Mandona|Oriente|2018
Linda, Louca e Mimada|Oriente|2014
Vida Longa, Mundo Pequeno|Oriente|~2018
Pras Damas|Oriente|2024
Deixe Me Ir|1Kilo|2018
Duro Igual Concreto|1Kilo|2019
De Love|1Kilo|2018
Sensação|1Kilo|2020
Dia de Caça|1Kilo|~2019
Tenta Vir|1Kilo|2019
Nosso Plano|Tribo da Periferia|2019
Resiliência|Tribo da Periferia|2021
Alma de Pipa|Tribo da Periferia|2016
Carro de Malandro|Tribo da Periferia|2005
Ela Tá Virada|Tribo da Periferia|2013
Valores|Tribo da Periferia|2014
Perdição|L7nnon|2019
Foto da Unha|L7nnon|2023
Ai preto|L7nnon|2022
Gratidão|L7nnon|2020
Raúl|L7nnon|2023
Freio da Blazer|L7nnon|2021
Malvadão 3|Xamã|~2021
Luxúria|Xamã|2018
Aeromoça|Xamã|2026
Deixe Me Ir|Xamã|2021
Just love|Xamã|2026
Era uma Vez|Xamã|2019
Vai Dar Certo (Vai na Fé)|Negra Li|~2025
Olha o Menino 2.0|Negra Li|2025
Filhos|Negra Li|2025
A Luta Não Acabou|Negra Li|2025
Uma Menina|Negra Li|2025
É o Poder|Karol Conká|2015
Tombei|Karol Conká|2014
Saudade|Karol Conká|2018
Dilúvio|Karol Conká|2021
Louca e Sagaz|Karol Conká|2021
Meu Bem|Iriê|2004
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
Rap Bonde da Cdd|Cidinho & Doca|~1995
Tudo É Festa!|MC Marcinho|2018
Nosso Primeiro Beijo|Gloria Groove|2024
Vermelho|Gloria Groove|2022
A queda|Gloria Groove|2021
Radar|Gloria Groove|2020
O Chá|Gloria Groove|2026
Caçador Do Tchutchuquinha|Bonde do Tigrão|2001
Tchu Tchuca|Bonde do Tigrão|2001
Prisioneira|Bonde do Tigrão|~2001
Copo De Vinho|MC Leozinho|2012
Tô Tranquilão|MC Leozinho|2012
Sou a Barbie Girl|Kelly Key|2005
Funk Com Pagodin|MC Fioti|2025
Luz do Luar 2 - Ciclo Lunar|MC Fioti|2023
Isso Me Convem|MC Fioti|2024
Estoy aqui|MC Fioti|2019
O Bebê|MC Kevinho|2018
Uma nora pra cada dia|MC Kevinho|2019
Tumbalatum|MC Kevinho|2016
Rabiola|MC Kevinho|2017
Pra Desestressar|MC João|2021
Falso Amigo|MC João|2021
Bi Festinha|Ludmilla|2026
Maliciosa|Ludmilla|2024
Joga Água|Ludmilla|2026
Falta de Mim|Ludmilla|2024
Você Já Sabe|Anitta|2026
Não Me Cutuca|Anitta|2026
Não Compensa|MC Kekel|2025
Partiu|MC Kekel|2016
Quem Mando Tu Terminar? (To Bonito To Né?)|MC Kekel|2017
Mandella É Meu Nome|MC Kekel|2017
Positividade|MC Bola|2021
Cria (O Bem Ainda Vence)|MC Bola|2025
Cara Fechada|MC Guimê|2025
País do Futebol 2|MC Guimê|~2018
Feliz no Simples|MC Guimê|~2018
Diamante|MC Guimê|2023
Tanto Faz|MC L da Vinte|2020
Não Explanar|MC L da Vinte|2020
Colocando Nela|MC L da Vinte|2021
Faz um Vuk Vuk (Teto Espelhado)|MC Kevin o Chris|~2019
Incendeia|MC Kevin o Chris|2025
Tipo Gin|MC Kevin o Chris|2021
Amor de Chocolate|Naldo Benny|2013
Exagerado|Naldo Benny|2021
Chantilly|Naldo Benny|2013
Se Joga|Naldo Benny|2021
Na Veia|Naldo Benny|2009
Vou Desafiar Você|MC Sapão|2014
Eu Sei Cantar|MC Sapão|2000
Você Partiu Meu Coração|Nego do Borel|2017
Me Solta|Nego do Borel|2018
Esqueci Como Namora|Nego do Borel|2017
Contatinho|Nego do Borel|2017
Princesa|Nego do Borel|2019
Recomeçar|Nego do Borel|2021
Fazer Falta|MC Livinho|~2019
Cheia de Marra|MC Livinho|2016
Só Lamento|MC Livinho|2024
Tenebrosa|MC Livinho|~2019
Tudo de Bom|MC Livinho|2016
Na Movimentação|MC Livinho|2022
Ilusão (Cracolândia)|MC Hariel|2020
Até o Sol Raiar|MC Hariel|2024
A Dança|MC Hariel|2024
O Fim é Triste|MC Hariel|2022
Vou Buscar|MC Hariel|~2022
Exemplos|MC Hariel|2022
Não Vou Te Bloquear|MC Don Juan|2021
Banco do Carona|MC Don Juan|~2023
Amar Amei|MC Don Juan|~2023
Se Eu Tiver Solteiro|MC Don Juan|2026
Final do Ano|MC Don Juan|~2023
To Gostando Tanto de Você|MC Don Juan|~2023
Sonhar|MC Gui|2014
Sua História|MC Gui|2016
No Talentinho|MC Gui|2018
Chama Ela|Lexa|2019
Frita|Lexa|2026
Aquecimento da Lexa|Lexa|2020
Só Depois do Carnaval|Lexa|2019
É Arte|Lexa|2025
Quebrar Seu Coração|Lexa|2020
Angra dos Reis|MC Daleste|2014
Em teu olhar|MC Daleste|2022
São Paulo|MC Daleste|2022
Deusa da Ostentação|MC Daleste|2014
Mais amor menos recalque|MC Daleste|2020
Don Juan Cafajeste|MC Kapela|2013
Zika Sai Pra Lá|MC Kapela|2021
Engole o Choro|MC Kapela|2015
Forte Abraço|MC Kapela|2021
Tá na Chuva|MC Kapela|2014
Louco e Sonhador|MC Neguinho do Kaxeta|2021
Problematica|MC Neguinho do Kaxeta|2021
Perigosa|MC Neguinho do Kaxeta|2021
Patrimônio da Firma|MC Neguinho do Kaxeta|2023
Vários Abandona|MC Neguinho do Kaxeta|2020
Rap Da Felicidade|DJ Marlboro|2018
Estrada Da Posse|DJ Marlboro|~2018
Rap Das Armas|DJ Marlboro|~2018
Me Leva|DJ Marlboro|~2018
Café Gelado|Buchecha|~2012
Nosso sonho|Buchecha|2012
Quero te encontrar|Buchecha|2012
Fico assim sem você|Buchecha|2012
Implacável|Buchecha|~2012
Dessa Vez (Dennis 2006)|MC Sabrina|2022
Love, Love|Melody|~2022
Princesinha|Melody|~2022
Assalto Perigoso|Melody|2021
Dois Apaixonados|Melody|~2022
Ao Contrário|Melody|2024
Atual Idiota|Melody|~2022
Não sou obrigada|Pocah|2019
Boombox|Pocah|2026
Nem On Nem Off|Pocah|2021
Quer mais?|Pocah|2018
X1|MC Cabelinho|2021
Eu sou o trem|MC Cabelinho|2021
Carta aberta|MC Cabelinho|2023
Essência de cria|MC Cabelinho|2021
Fogo e gasolina|MC Cabelinho|2022
Né segredo|MC Cabelinho|2022
Bate coxa|Pedro Sampaio|2026
Dançarina|Pedro Sampaio|2022
Cavalinho|Pedro Sampaio|2024
Bota um funk|Pedro Sampaio|2025
Pocpoc|Pedro Sampaio|2023
Errada Ela Não Tá|MC Jottapê|2021
Bate Palma|MC Jottapê|2020
Química|Biel|2015
Melhor assim|Biel|2016
Demorô|Biel|2015
Pimenta|Biel|~2015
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
Under Pressure|Queen|1981
Sympathy For The Devil|The Rolling Stones|1968
Wild Horses|The Rolling Stones|1971
Miss You|The Rolling Stones|1978
Immigrant Song|Led Zeppelin|1970
Kashmir|Led Zeppelin|1975
Black Dog|Led Zeppelin|1971
Babe I'm Gonna Leave You|Led Zeppelin|1969
Perfect Strangers|Deep Purple|1984
Knocking At Your Back Door|Deep Purple|1984
A Gypsy's Kiss|Deep Purple|1984
Time|Pink Floyd|1973
Shine On You Crazy Diamond (Pts. 1-5)|Pink Floyd|1975
The Great Gig in the Sky|Pink Floyd|1973
New Kid in Town|Eagles|1976
Hells Bells|AC/DC|1980
T.n.t.|AC/DC|1975
You Shook Me All Night Long|AC/DC|1980
So Lonely|The Police|1978
Sunday Bloody Sunday|U2|1983
One|U2|1988
New Year's Day|U2|1983
Pride (In The Name Of Love)|U2|1984
Knockin' On Heaven's Door|Guns N' Roses|1987
Don't Cry (Original)|Guns N' Roses|1991
Bed Of Roses|Bon Jovi|1983
Runaway|Bon Jovi|1983
Ain't Talkin' 'Bout Love|Van Halen|1978
You Really Got Me|Van Halen|1978
Can't Stop Lovin' You|Van Halen|1995
Carrie|Europe|1981
Rock the Night|Europe|1986
For Whom The Bell Tolls|Metallica|1984
One|Metallica|1988
The Unforgiven|Metallica|1991
Fade To Black|Metallica|1984
Send Me An Angel|Scorpions|1990
Magic Carpet Ride|Steppenwolf|1968
Roadhouse Blues|The Doors|1967
Break on Through (To the Other Side)|The Doors|1967
All Along the Watchtower|Jimi Hendrix|1968
Hey Joe|Jimi Hendrix|1966
Little Wing|Jimi Hendrix|1967
Red House|Jimi Hendrix|~1967
The Wind Cries Mary|Jimi Hendrix|~1967
War Pigs|Black Sabbath|1970
Suzie Q|Creedence Clearwater Revival|1968
Simple Man|Lynyrd Skynyrd|1973
Free Bird|Lynyrd Skynyrd|1973
Walk This Way|Aerosmith|1975
Sweet Emotion|Aerosmith|1975
Hole In My Soul|Aerosmith|1997
Dude (Looks Like A Lady)|Aerosmith|1987
The Chain|Fleetwood Mac|1977
Everywhere|Fleetwood Mac|1987
Go Your Own Way|Fleetwood Mac|1976
Detroit Rock City|KISS|1976
Forever|KISS|1989
Any Way You Want It|Journey|1980
Who's Crying Now|Journey|1981
Rosanna|Toto|1982
Romeo and Juliet|Dire Straits|1980
Starman|David Bowie|1972
Modern Love|David Bowie|1983
Run To The Hills|Iron Maiden|1982
Hallowed Be Thy Name|Iron Maiden|1982
No More Tears|Ozzy Osbourne|1991
Hellraiser|Ozzy Osbourne|1991
Mama, I'm Coming Home|Ozzy Osbourne|1991
Love Bites|Def Leppard|1987
Hysteria|Def Leppard|1987
London Calling|The Clash|1979
Rock the Casbah|The Clash|1982
I Fought the Law|The Clash|1979
I Wanna Be Sedated|Ramones|1978
Rockaway Beach|Ramones|1977
Burning Love|Elvis Presley|1968
You Never Can Tell|Chuck Berry|1964
Lucille|Little Richard|1957
Is This Love|Whitesnake|1987
Still Of The Night|Whitesnake|1987
Gimme All Your Lovin'|ZZ Top|1983
Sharp Dressed Man|ZZ Top|1982
Rough Boy|ZZ Top|1985
Layla|Eric Clapton|1970
Forever Man|Eric Clapton|1985
Heaven|Bryan Adams|1984
Run To You|Bryan Adams|1984
Burn|The Cure|1987
Close to Me|The Cure|1985
Baba O'Riley|The Who|~1976
Behind Blue Eyes|The Who|~1976
Won't Get Fooled Again|The Who|~1976
Pinball Wizard|The Who|~1976
Tom Sawyer|Rush|~1985
Limelight|Rush|~1985
Time Stand Still|Rush|~1985
I Can't Dance|Genesis|~1991
Jesus He Knows Me|Genesis|1991
That's All|Genesis|1900
Owner of a Lonely Heart|Yes|1983
Roundabout|Yes|1971
Sunny Afternoon|The Kinks|~1978
All Day And All Of The Night|The Kinks|~1978
House of the Rising Sun|The Animals|~1960
Good Vibrations|The Beach Boys|~1982
Surfin' U.S.A.|The Beach Boys|~1982
Knockin' On Heaven's Door|Bob Dylan|~1991
Like a Rolling Stone|Bob Dylan|~1991
I Want You|Bob Dylan|~1991
The Times They Are A-Changin'|Bob Dylan|~1991
Heart of Gold|Neil Young|1977
Harvest Moon|Neil Young|1992
Old Man|Neil Young|1977
Streets of Philadelphia|Bruce Springsteen|1995
Dancing In the Dark|Bruce Springsteen|1984
Born in the U.S.A.|Bruce Springsteen|1984
I'm On Fire|Bruce Springsteen|1984
Learning To Fly|Tom Petty and the Heartbreakers|~1988
Alone|Heart|1987
Crazy On You|Heart|1987
I Want to Know What Love Is|Foreigner|~1982
Urgent|Foreigner|1982
More Than a Feeling|Boston|~1980
Peace of Mind|Boston|~1980
Dust in the Wind|Kansas|~1974
Carry on Wayward Son|Kansas|~1974
Renegade|Styx|~1977
Can't Fight This Feeling|REO Speedwagon|~1981
Keep on Loving You|REO Speedwagon|~1981
The Logical Song|Supertramp|~1979
Breakfast In America|Supertramp|~1979
Goodbye Stranger|Supertramp|~1979
Long Train Runnin'|The Doobie Brothers|1975
Listen to the Music|The Doobie Brothers|1975
Lonely People|America|~1977
Ventura Highway|America|1977
The Joker|Steve Miller Band|~1976
Abracadabra|Steve Miller Band|~1976
Breaking the Law|Judas Priest|~1984
Painkiller|Judas Priest|~1984
Electric Eye|Judas Priest|~1984
Ace of Spades|Motörhead|1980
Enter Sandman|Motörhead|~1980
God Was Never on Your Side|Motörhead|~1980
Holy Diver|Dio|1983
Rainbow in the Dark|Dio|~1983
Symphony Of Destruction|Megadeth|1992
A Tout Le Monde|Megadeth|1994
Tornado Of Souls|Megadeth|1990
Holy Wars...The Punishment Due|Megadeth|1990
We're Not Gonna Take It|Twisted Sister|~1981
I Wanna Rock|Twisted Sister|~1981
Kickstart My Heart|Mötley Crüe|~1985
Girls, Girls, Girls|Mötley Crüe|~1985
Dr. Feelgood|Mötley Crüe|~1985
Nothin' But A Good Time|Poison|~1991
Something To Believe In|Poison|1991
I Remember You|Skid Row|1989
18 and Life|Skid Row|1989
More Than Words|Extreme|~1986
To Be With You|Mr. Big|~1987
Wild World|Mr. Big|~1987
Don't Know What You Got (Till It's Gone)|Cinderella|~1986
Nobody's Fool|Cinderella|1986
Round and Round|Ratt|~1984
Eyes Without A Face|Billy Idol|~1987
Rebel Yell|Billy Idol|~1987
White Wedding|Billy Idol|~1987
There Is a Light That Never Goes Out|The Smiths|1986
Bigmouth Strikes Again|The Smiths|~1986
Back to the Old House|The Smiths|~1986
This Charming Man|The Smiths|~1986
Blue Monday|New Order|1983
Love Will Tear Us Apart|Joy Division|1980
Disorder|Joy Division|1979
Atmosphere|Joy Division|1980
Mandela Day|Simple Minds|~1985
Alive And Kicking|Simple Minds|~1985
Our Secrets Are the Same|Simple Minds|~1985
Ordinary World|Duran Duran|1993
A View to a Kill|Duran Duran|~1987
Save a Prayer|Duran Duran|1982
Good Times (with Jimmy Barnes)|INXS|~1987
Need You Tonight|INXS|~1987
Never Tear Us Apart|INXS|~1987
Beds Are Burning|Midnight Oil|1987
The Dead Heart|Midnight Oil|1987
Down Under|Men at Work|~1981
Who Can It Be Now?|Men at Work|1981
Maria|Blondie|~1983
Heart Of Glass|Blondie|1983
Call Me|Blondie|~1983
Psycho Killer|Talking Heads|~1983
Burning Down the House|Talking Heads|1983
Drive|The Cars|~1984
Heartbeat City|The Cars|1984
The Flame|Cheap Trick|~1982
All Right Now|Free|~1967
Bad Company|Bad Company|1970
If You Needed Somebody|Bad Company|~1970
Where Are You Now|Nazareth|~1976
Love Hurts|Nazareth|~1976
Lady in Black|Uriah Heep|~1970
Easy Livin'|Uriah Heep|~1970
Aqualung|Jethro Tull|~1976
Locomotive Breath|Jethro Tull|~1976
Bang a Gong (Get It On)|T. Rex|~1969
More Than This|Roxy Music|~1976
Jealous Guy|Roxy Music|~1976
Imagine|John Lennon|~1978
Beautiful Boy (Darling Boy)|John Lennon|~1978
Jealous Guy|John Lennon|~1978
Say Say Say|Paul McCartney|~1987
Silly Love Songs|Paul McCartney|~1987
Band On The Run|Paul McCartney|~1987
Ebony And Ivory|Paul McCartney|~1987
My Sweet Lord|George Harrison|1970
Got My Mind Set on You|George Harrison|1987
Isn't It A Pity|George Harrison|1970
Goodnight Tonight|Wings|~1974
Wild Life|Wings|~1974
Photograph|Ringo Starr|~1969
It’s Been Too Long|Ringo Starr|~1969
Da Ya Think I'm Sexy?|Rod Stewart|1978
Have You Ever Seen The Rain|Rod Stewart|~1974
Maggie May|Rod Stewart|1971
El Condor Pasa (If I Could)|Simon & Garfunkel|1970
The Boxer|Simon & Garfunkel|1970
Bridge Over Troubled Water|Simon & Garfunkel|1970
Mr. Tambourine Man|The Byrds|~1962
Strange Brew|Cream|~1963
Sunshine Of Your Love|Cream|~1963
Me and Bobby McGee|Janis Joplin|1971
To Love Somebody|Janis Joplin|~1971
Kozmic Blues|Janis Joplin|~1971
Try (Just a Little Bit Harder)|Janis Joplin|~1971
White Rabbit|Jefferson Airplane|~1964
Somebody to Love|Jefferson Airplane|~1964
I'm a Believer|The Monkees|~1962
Elenore|The Turtles|~1969
Time of the Season|The Zombies|~1969
Everyday|Buddy Holly|~1959
True Love Ways|Buddy Holly|~1959
Great Balls Of Fire|Jerry Lee Lewis|~1955
Johnny B. Goode|Jerry Lee Lewis|~1955
Oh, Pretty Woman|Roy Orbison|~1983
You Got It|Roy Orbison|~1983
Poison|Alice Cooper|1989
School's Out|Alice Cooper|1972
No More Mr. Nice Guy|Alice Cooper|~1980
Princess Of The Dawn|Accept|1986
Balls to the Wall|Accept|1983
Got The Time|Anthrax|~1987
Madhouse|Anthrax|1985
Caught In A Mosh|Anthrax|1990
Raining Blood|Slayer|~1989
Angel Of Death|Slayer|~1989
Seasons In The Abyss|Slayer|~1989
I'd Do Anything For Love (But I Won't Do That)|Meat Loaf|~1989
Bat Out of Hell|Meat Loaf|~1989
Shout|Tears for Fears|~1987
Mad World|Tears for Fears|~1987
Woman In Chains|Tears for Fears|~1987
Cities In Dust|Siouxsie and the Banshees|~1985
The Passenger|Siouxsie and the Banshees|~1985
Love Shack|The B-52's|~1989
Roam|The B-52's|1989
Heat Of The Moment|Asia|~1979
Eye of the Tiger|Survivor|~1981
Burning Heart|Survivor|~1981
The Thrill Is Gone|B.B. King|~1989
Chains And Things|B.B. King|~1989
Lucille|B.B. King|~1989
Still Got The Blues|Gary Moore|1992
As The Years Go Passing By|Gary Moore|1992
Your Love|The Outfield|1998
The Road to Hell Part 2|Chris Rea|1989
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
The Man Who Sold The World|Nirvana|1994
Heart-Shaped Box|Nirvana|1993
Shiny Happy People|R.E.M.|1991
The One I Love|R.E.M.|1987
Man On The Moon|R.E.M.|1992
Dreams|The Cranberries|1992
Supersonic|Oasis|1994
Stand By Me|Oasis|1987
Stop Crying Your Heart Out|Oasis|2002
Whatever|Oasis|1994
Snow (Hey Oh)|Red Hot Chili Peppers|2006
No Surprises|Radiohead|1997
Karma Police|Radiohead|1997
Let Down|Radiohead|1997
Exit Music (For A Film)|Radiohead|1997
Jigsaw Falling Into Place|Radiohead|2007
Somewhere I Belong|Linkin Park|2003
Crawling|Linkin Park|2000
Going Under|Evanescence|2003
Call Me When You're Sober|Evanescence|2006
The Hardest Button to Button|The White Stripes|2003
Blue Orchid|The White Stripes|2005
Human|The Killers|2008
When You Were Young|The Killers|2006
21 Guns|Green Day|2009
When I Come Around|Green Day|1994
Burn It to the Ground|Nickelback|2008
Rockstar|Nickelback|2005
Bad Liar|Imagine Dragons|2018
Whatever It Takes|Imagine Dragons|2017
Enemy|Imagine Dragons|2021
Daughter|Pearl Jam|1993
Walk|Foo Fighters|2011
All My Life|Foo Fighters|2002
Come Out and Play|The Offspring|1994
Adam's Song|blink-182|1999
First Date|blink-182|2001
Lonely Day|System of a Down|2005
Aerials|System of a Down|2001
ATWA|System of a Down|2001
Wake Up|Rage Against The Machine|1992
Renegades Of Funk|Rage Against The Machine|2000
Sleep Now In the Fire|Rage Against The Machine|1999
Fell On Black Days|Soundgarden|1994
Spoonman|Soundgarden|1994
Interstate Love Song|Stone Temple Pilots|1994
Vasoline|Stone Temple Pilots|1994
Nutshell|Alice in Chains|1993
Would?|Alice in Chains|1992
Even If It Kills Me|Papa Roach|~2004
Scars|Papa Roach|2004
Getting Away With Murder|Papa Roach|2004
Girls & Boys|Blur|1994
Charmless Man|Blur|1995
Parklife|Blur|1994
Lucky Man|The Verve|1997
The Drugs Don't Work|The Verve|1997
Sonnet|The Verve|1997
The Adults Are Talking|The Strokes|~2011
Selfless|The Strokes|~2011
I Wanna Be Yours|Arctic Monkeys|2013
Why'd You Only Call Me When You're High?|Arctic Monkeys|2013
No. 1 Party Anthem|Arctic Monkeys|2013
R U Mine?|Arctic Monkeys|2012
This fffire|Franz Ferdinand|2004
No You Girls|Franz Ferdinand|2009
Starlight|Muse|2006
Hush|Muse|~2006
Hysteria|Muse|2003
Time is Running Out|Muse|2003
The Only Exception|Paramore|2009
All I Wanted|Paramore|2009
I'm with You|Avril Lavigne|2002
When You're Gone|Avril Lavigne|2007
What the Hell|Avril Lavigne|2011
Nobody's Home|Avril Lavigne|2004
Helena|My Chemical Romance|2004
Famous Last Words|My Chemical Romance|2006
Houdini|Foster the People|2011
Sit Next to Me|Foster the People|2017
Wait for Me|Kings of Leon|2013
Closer|Kings of Leon|2008
The loneliest|Måneskin|2022
Baby said|Måneskin|2021
Here Without You|3 Doors Down|2000
When I'm Gone|3 Doors Down|2000
Thank U|Alanis Morissette|1998
Spaceman|4 Non Blondes|1992
Like a Stone|Audioslave|2003
Be Yourself|Audioslave|2005
I Am the Highway|Audioslave|2007
Duality|Slipknot|2004
Psychosocial|Slipknot|2008
Snuff|Slipknot|2008
Before I Forget|Slipknot|2004
Wait and Bleed|Slipknot|2008
The Devil in I|Slipknot|2014
Behind Blue Eyes|Limp Bizkit|2005
Take A Look Around|Limp Bizkit|2005
Boiler|Limp Bizkit|2000
Just Like This|Limp Bizkit|2008
So Far Away|Staind|2003
Warm Safe Place|Staind|2001
One Last Breath|Creed|~1996
My Sacrifice|Creed|~1996
Higher|Creed|~1996
With Arms Wide Open|Creed|~1996
Animal I Have Become|Three Days Grace|2006
I Hate Everything About You|Three Days Grace|2003
Never Too Late|Three Days Grace|2006
The Diary Of Jane|Breaking Benjamin|2006
Breath|Breaking Benjamin|2011
Dance With The Devil|Breaking Benjamin|2006
Broken|Seether|~2003
Careless Whisper|Seether|~2003
Fine Again|Seether|~2003
The Reason|Hoobastank|~1998
Out Of Control|Hoobastank|~1998
I'm Just a Kid|Simple Plan|2002
Perfect|Simple Plan|2002
Take My Hand|Simple Plan|2008
The Anthem|Good Charlotte|~2001
Lifestyles of the Rich & Famous|Good Charlotte|~2001
The River|Good Charlotte|~2001
In Too Deep|Sum 41|2001
Pieces|Sum 41|2009
With Me|Sum 41|2007
Centuries|Fall Out Boy|2014
Thnks fr th Mmrs|Fall Out Boy|2007
Dance, Dance|Fall Out Boy|2005
Immortals|Fall Out Boy|2015
House of Memories|Panic! at the Disco|2016
High Hopes|Panic! at the Disco|2018
The Ballad of Mona Lisa|Panic! at the Disco|2011
Emperor's New Clothes|Panic! at the Disco|2015
The Middle|Jimmy Eat World|2001
Pain|Jimmy Eat World|2004
Ocean Avenue|Yellowcard|2003
Breathing|Yellowcard|2003
Gives You Hell|The All-American Rejects|2008
Dirty Little Secret|The All-American Rejects|2005
Island In The Sun|Weezer|2001
Go Away|Weezer|~1997
Say It Ain't So|Weezer|1994
1979|The Smashing Pumpkins|~1995
Bullet With Butterfly Wings|The Smashing Pumpkins|1995
Tonight, Tonight|The Smashing Pumpkins|1995
Black Stars|The Smashing Pumpkins|~1995
Glycerine|Bush|~1993
Machinehead|Bush|~1993
The Dolphin's Cry|Live|1999
Colorblind|Counting Crows|~1998
Mr. Jones|Counting Crows|~1998
Only Wanna Be With You|Hootie & the Blowfish|1994
Push|Matchbox Twenty|~2002
Unwell|Matchbox Twenty|2002
Hey, Soul Sister|Train|2010
Drive By|Train|2012
Drops of Jupiter (Tell Me)|Train|2001
For You|The Calling|~2015
Dust|The Calling|~2015
You And Me|Lifehouse|2005
Après La Vie|Lifehouse|2026
How to Save a Life|The Fray|2006
You Found Me|The Fray|2007
Look After You|The Fray|2006
Run|Snow Patrol|2004
Open Your Eyes|Snow Patrol|~2004
Chasing Cars|Snow Patrol|~2004
Everybody's Changing|Keane|~2006
This Is The Last Time|Keane|~2006
Is It Any Wonder?|Keane|2006
Silenced By The Night|Keane|~2006
Sing|Travis|2001
Side|Travis|~2010
The Bitter End|Placebo|2006
Every You Every Me|Placebo|1998
This Picture|Placebo|2006
The World Is Not Enough|Garbage|~2016
Empty|Garbage|2016
Don't Speak|No Doubt|2003
Just A Girl|No Doubt|2002
It's My Life|No Doubt|2003
All I Wanna Do|Sheryl Crow|1993
Real Gone|Sheryl Crow|~1993
Lonely Boy|The Black Keys|2011
Gold on the Ceiling|The Black Keys|2011
Little Black Submarines|The Black Keys|2011
Trouble|Cage the Elephant|2015
Cold Cold Cold|Cage the Elephant|2015
Beaches In Tennessee|Cage the Elephant|2026
Stressed Out|Twenty One Pilots|2015
Ride|Twenty One Pilots|2015
Heathens|Twenty One Pilots|2016
Drag Path|Twenty One Pilots|2026
Doubt|Twenty One Pilots|2015
The Line|Twenty One Pilots|~2015
About You|The 1975|2025
If You’re Too Shy (Let Me Know)|The 1975|2020
It's Not Living (If It's Not With You)|The 1975|2018
Let It Happen|Tame Impala|2015
Borderline|Tame Impala|2020
One More Hour|Tame Impala|2020
Mother Never Told You|Royal Blood|2026
Ten Over Ten|Royal Blood|2026
Highway Tune|Greta Van Fleet|2013
Tear It Down|Greta Van Fleet|2026
Mary On A Cross|Ghost|2022
It's A Sin|Ghost|2026
Jesus He Knows Me|Ghost|2023
The Sound of Silence|Disturbed|2015
Stricken|Disturbed|2005
Indestructible|Disturbed|2008
Decadence|Disturbed|2005
Sonne|Rammstein|2010
Du hast|Rammstein|2018
Deutschland|Rammstein|2019
Mein Herz brennt|Rammstein|2010
Wish I Had an Angel|Nightwish|2004
Nemo|Nightwish|2021
Tribal|Nightwish|2026
Faster|Within Temptation|2011
Through Fire & Ashes|Within Temptation|2026
Paradise (What About Us?)|Within Temptation|2013
Join Me In Death|HIM|~1999
Wicked Game|HIM|~1999
In the Shadows|The Rasmus|2003
No Fear|The Rasmus|2005
Drive|Incubus|2000
Wish You Were Here|Incubus|2001
Love Hurts|Incubus|2006
Youth of the Nation|P.O.D.|2001
Alive|P.O.D.|2006
Boom|P.O.D.|2002
My Own Summer (Shove It)|Deftones|1997
Change (In the House of Flies)|Deftones|2000
Be Quiet and Drive (Far Away)|Deftones|1997
Pneuma|Tool|2019
Forty Six & 2|Tool|2019
Schism|Tool|2001
Hurt|Nine Inch Nails|1994
Heresy|Nine Inch Nails|1994
As Alive As You Need Me To Be|Nine Inch Nails|~1994
Third Day Of A Seven Day Binge|Marilyn Manson|2014
This Is Halloween|Marilyn Manson|~2014
Deep Six|Marilyn Manson|2014
Unalive|Marilyn Manson|2026
Easy|Faith No More|1992
Epic|Faith No More|1999
Midlife Crisis|Faith No More|1992
Dragula|Rob Zombie|1998
Living Dead Girl|Rob Zombie|1998
Feel So Numb|Rob Zombie|2009
Make It Wit Chu|Queens of the Stone Age|2007
Insignificant Other|Queens of the Stone Age|2026
It's Only Love|Queens of the Stone Age|2026
Joker And The Thief|Wolfmother|2006
Woman|Wolfmother|2006
Are You Gonna Be My Girl|Jet|2003
Look What You've Done|Jet|~2011
Tick Tick Boom|The Hives|2007
Walk Idiot Walk|The Hives|2005
Get Free|The Vines|2002
Helicopter|Bloc Party|2005
Banquet|Bloc Party|2005
Time Bomb|Rancid|2015
Fall Back Down|Rancid|2003
American Jesus|Bad Religion|1993
Infected|Bad Religion|2008
Shine|Collective Soul|1994
Two Princes|Spin Doctors|2000
No Rain|Blind Melon|1992
Ana's Song (Open Fire)|Silverchair|1999
Anthem for the Year 2000|Silverchair|1999
Jumper|Third Eye Blind|1997
Every Morning|Sugar Ray|~1995
Tastes Like Summer|James Blunt|2026
1973|James Blunt|2007
Another Year|James Blunt|2026
Ophelia|The Lumineers|2016
Stubborn Love|The Lumineers|2012
Sleep On The Floor|The Lumineers|2016
White Blank Page|Mumford & Sons|2009
The Cave|Mumford & Sons|2009
I Will Wait|Mumford & Sons|~2009
Dirty Paws|Of Monsters and Men|2012
Love Love Love|Of Monsters and Men|2012
King And Lionheart|Of Monsters and Men|2012
I Ain't Worried|OneRepublic|2022
Runaway|OneRepublic|2023
Run|OneRepublic|2021
Need Your Love|OneRepublic|2026
Sunshine|OneRepublic|2021
Rescue Me|OneRepublic|2019
Hall of Fame|The Script|2012
Superheroes|The Script|2014
Breakeven|The Script|2008
The Man Who Can't Be Moved|The Script|2008
It's Not Over|Daughtry|2016
Separate Ways (Worlds Apart)|Daughtry|2023
Cut the Cord|Shinedown|2015
Simple Man|Shinedown|2003
Dog Days Are Over|Florence + The Machine|2010
You've Got The Love|Florence + The Machine|2010
Cosmic Love|Florence + The Machine|2010
Everybody Scream|Florence + The Machine|~2010
Kids|MGMT|2008
Little Dark Age|MGMT|2018
Electric Feel|MGMT|2008
Lisztomania|Phoenix|2014
If I Ever Feel Better|Phoenix|2000
1901|Phoenix|2014
Wings On Fire|Interpol|2026
This Mirror Weighs a Ton|Interpol|2026
Feel Good Inc.|Gorillaz|2005
On Melancholy Hill|Gorillaz|2010
DARE|Gorillaz|2005
Rhinestone Eyes|Gorillaz|2010
Common People|Pulp|~1992
Disco 2000|Pulp|~1992
My Favourite Game|The Cardigans|1998
Your Love Is a Song|Switchfoot|2009
Dare You To Move|Switchfoot|2000
Fairytale of New York|Hozier|2026
Too Sweet|Hozier|2024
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
Like a Prayer|Madonna|1989
Hung Up|Madonna|2005
True Colors|Cyndi Lauper|1986
The Sun Always Shines on T.V.|a-ha|1985
Crying in the Rain|a-ha|1990
Together Forever|Rick Astley|1987
Here Comes the Rain Again|Eurythmics|1983
Miracle Of Love|Eurythmics|1986
Cowboys and Angels|George Michael|1990
Faith|George Michael|1987
Freedom! '90|George Michael|1990
I Will Always Love You|Whitney Houston|1992
I Have Nothing|Whitney Houston|1992
My Love Is Your Love|Whitney Houston|1998
Holding Out for a Hero|Bonnie Tyler|1975
Si demain... (Turn round)|Bonnie Tyler|~1979
Shiver|Natalie Imbruglia|2005
Criminal|Britney Spears|2011
Womanizer|Britney Spears|2008
Circus|Britney Spears|2008
As Long as You Love Me|Backstreet Boys|1996
Ave Maria|Beyoncé|2008
All Night|Beyoncé|2016
Morning dew (donk)|Beyoncé|~2008
Only Girl (In The World)|Rihanna|2010
Disturbia|Rihanna|2007
Always Remember Us This Way|Lady Gaga|2018
Animals|Maroon 5|2014
Memories|Maroon 5|2019
Maps|Maroon 5|2014
Lucky|Jason Mraz|2008
I Won't Give Up|Jason Mraz|2012
93 Million Miles|Jason Mraz|2012
Skyfall|Adele|2012
Easy On Me|Adele|~2011
Legendary Lovers|Katy Perry|2013
The One That Got Away|Katy Perry|2010
I Just Might|Bruno Mars|~2012
On My Soul|Bruno Mars|~2012
Nothing Breaks Like a Heart|Mark Ronson|2018
Valerie|Mark Ronson|2006
Freedom|Pharrell Williams|2015
Double Life|Pharrell Williams|2024
Just a Cloud Away|Pharrell Williams|2013
Azizam|Ed Sheeran|2025
Photograph|Ed Sheeran|2014
Save Your Tears|The Weeknd|2020
I Feel It Coming|The Weeknd|2016
Call Out My Name|The Weeknd|2018
Die For You|The Weeknd|2016
One Of The Girls|The Weeknd|2023
Go Easy|Dua Lipa|2026
Training Season|Dua Lipa|2024
Houdini|Dua Lipa|2023
Bass Persuades|Miley Cyrus|2026
Dream As One|Miley Cyrus|2025
We Can't Stop|Miley Cyrus|2013
Coming Up Roses|Harry Styles|2026
Sign of the Times|Harry Styles|2017
Lovely|Billie Eilish|2018
Wildflower|Billie Eilish|2024
Chihiro|Billie Eilish|2024
When the party's over|Billie Eilish|2018
When Doves Cry|Prince|1984
Do You Really Want To Hurt Me|Culture Club|1982
So|Soft Cell|1981
Never Let Me Down Again|Depeche Mode|1987
Just Can't Get Enough|Depeche Mode|1981
Personal Jesus|Depeche Mode|1987
Man With The Bag|Jessie J|2015
Masterpiece|Jessie J|2014
I'll never know why|Jessie J|2025
Hello|Lionel Richie|1983
Say You, Say Me|Lionel Richie|1985
Part-Time Lover|Stevie Wonder|1985
Superstition|Stevie Wonder|1972
Against All Odds (Take a Look at Me Now)|Phil Collins|1984
You Can't Hurry Love|Phil Collins|1982
I'm Still Standing|Elton John|1983
We Don't Need Another Hero (Thunderdome)|Tina Turner|1985
Proud Mary|Tina Turner|1970
Drink Before the War|Sinéad O'Connor|1987
He Wasn't Man Enough|Toni Braxton|2000
Spanish Guitar|Toni Braxton|2000
I Want You Back|*NSYNC|1996
Hurt|Christina Aguilera|2006
It's the Most Wonderful Time of the Year|Kylie Minogue|2015
Toxic till the end|ROSÉ|2024
New trick|ROSÉ|2026
Daisies|Justin Bieber|2025
What Do You Mean?|Justin Bieber|2015
Confident|Justin Bieber|2013
Never Say Never|Justin Bieber|2010
Night Changes|One Direction|2014
Steal My Girl|One Direction|2014
Drag Me Down|One Direction|2015
Best Song Ever|One Direction|2013
The Fate of Ophelia|Taylor Swift|2025
Patient Zero|Taylor Swift|2026
Hate that i made you love me|Ariana Grande|2026
Dangerous Woman|Ariana Grande|2016
We can't be friends (wait for your love)|Ariana Grande|2024
I'm Not The Only One|Sam Smith|2014
Too Good At Goodbyes|Sam Smith|2017
Fire On Fire|Sam Smith|2018
Unholy|Sam Smith|2022
Bring Me Love|John Legend|2018
Snowman|Sia|2017
The Greatest|Sia|2016
Ho Ho Ho|Sia|2017
Bird Set Free|Sia|2015
Team|Lorde|2013
Ribs|Lorde|2013
Buzzcut Season|Lorde|2013
Cinnamon Girl|Lana Del Rey|2019
Young And Beautiful|Lana Del Rey|2013
Crazy For You|Lana Del Rey|2026
Salvatore|Lana Del Rey|2015
Somebody|Gotye|2024
Run Away With Me|Carly Rae Jepsen|2015
Cut To The Feeling|Carly Rae Jepsen|2017
Bam Bam|Camila Cabello|2022
Shameless|Camila Cabello|2019
Never Be the Same|Camila Cabello|2017
Stitches|Shawn Mendes|2015
Mercy|Shawn Mendes|2016
I Know What You Did Last Summer|Shawn Mendes|2015
Stupid song|Olivia Rodrigo|2026
Never Seen the Rain|Tones And I|2019
Fly Away|Tones And I|2020
You Know I'm No Good|Amy Winehouse|2006
Love Is A Losing Game|Amy Winehouse|2006
Pocketful of Sunshine|Natasha Bedingfield|2008
Get Over You|Sophie Ellis-Bextor|2001
SWIM|BTS|2026
Body to Body|BTS|2026
Hooligan|BTS|2026
Mystical Magical|Benson Boone|2025
In The Stars|Benson Boone|2021
I'm Outta Love|Anastácia|1997
Left Outside Alone|Anastácia|2004
Sick and Tired|Anastácia|2004
Paid My Dues|Anastácia|2001
One Day In Your Life|Anastácia|2001
Uptown Girl|Billy Joel|1983
Vienna|Billy Joel|2008
Piano Man|Billy Joel|2011
It Must Have Been Love|Roxette|~1995
Listen To Your Heart|Roxette|~1995
The Look|Roxette|~1995
Smooth Operator|Sade|1984
Kiss of Life|Sade|1992
Like a Tattoo|Sade|~1988
Holding Back the Years|Simply Red|~1990
If You Don't Know Me by Now|Simply Red|~1990
Stars|Simply Red|~1990
Kiss from a Rose|Seal|2004
Love's Divine|Seal|2003
Les Mots (Duet with Mylene Farmer)|Seal|~2003
When a Man Loves a Woman|Michael Bolton|1991
Songbird|Kenny G|1997
Even If My Heart Would Break|Kenny G|~1997
All For You|Janet Jackson|2001
Together Again|Janet Jackson|1997
That's The Way Love Goes|Janet Jackson|2000
Straight Up|Paula Abdul|1988
Right Here Waiting|Richard Marx|1989
Hazard|Richard Marx|~1989
Goodbye|Air Supply|~1980
Without You|Air Supply|~1980
If You Leave Me Now|Chicago|~1982
You're the Inspiration|Chicago|~1982
Top Of The World|Carpenters|~1972
Yesterday Once More|Carpenters|~1972
Woman In Love|Barbra Streisand|~1980
Guilty|Barbra Streisand|1980
Hopelessly Devoted To You|Olivia Newton-John|~1976
Physical|Olivia Newton-John|~1976
Sweet Caroline|Neil Diamond|~1974
Girl, You'll Be A Woman Soon|Neil Diamond|~1974
We Wish You The Merriest|Frank Sinatra|~1978
Fly Me To The Moon|Frank Sinatra|~1978
Dream A Little Dream Of Me|Louis Armstrong|~1962
That Old Feeling|Louis Armstrong|~1962
When The Saints Go Marching In|Louis Armstrong|~1962
L-o-v-e|Nat King Cole|~1969
Sunrise|Norah Jones|2004
Don't Know Why|Norah Jones|2003
West End girls|Pet Shop Boys|1984
Go West|Pet Shop Boys|~1986
Domino dancing|Pet Shop Boys|1988
A Little Respect|Erasure|~1988
Baby On The Radio Forever|Erasure|~1988
True|Spandau Ballet|1983
Gold|Spandau Ballet|1983
Why|Annie Lennox|2009
A Whiter Shade of Pale|Annie Lennox|1995
I Think We're Alone Now|Tiffany|~1982
Cruel Summer|Bananarama|1984
Touch Me (I Want Your Body)|Samantha Fox|~1982
Maria Magdalena|Sandra|1985
In The Heat Of The Night|Sandra|1985
Cheri Cheri Lady|Modern Talking|~1981
Brother Louie|Modern Talking|~1981
Truly Madly Deeply|Savage Garden|1997
I Knew I Loved You|Savage Garden|1999
MMMBop|Hanson|~1994
Uptown Girl|Westlife|2001
You Raise Me Up|Westlife|~2001
Picture Of You|Boyzone|1997
Gave It All Away|Boyzone|2010
Back for Good|Take That|2006
Patience|Take That|2006
Angels|Robbie Williams|2003
Feel|Robbie Williams|2003
Keep On Movin'|Five|1999
Never Ever|All Saints|2001
Thank You|Dido|2000
Here With Me|Dido|2000
Hunter|Dido|2000
Hands|Jewel|1995
You're Still The One|Shania Twain|~1997
Man! I Feel Like A Woman!|Shania Twain|~1997
That Don't Impress Me Much|Shania Twain|~1997
Breathe|Faith Hill|1999
Can't Fight The Moonlight|LeAnn Rimes|2000
The Right Kind Of Wrong|LeAnn Rimes|~2000
Caribbean Blue|Enya|1991
Only Time|Enya|2000
Just Give Me a Reason|P!nk|2012
Try|P!nk|2012
Just Like Fire|P!nk|2016
Trustfall|P!nk|2023
A Million Dreams|P!nk|2018
Sober|P!nk|~2016
Stronger (What Doesn't Kill You)|Kelly Clarkson|2011
Heartbeat Song|Kelly Clarkson|2015
Come Clean|Hilary Duff|2003
What Dreams Are Made Of|Hilary Duff|~2003
Only Human|Jonas Brothers|2019
Love Me To Heaven|Jonas Brothers|2025
Burnin' Up|Jonas Brothers|2019
Heart Attack|Demi Lovato|2013
Really Don't Care|Demi Lovato|2013
I Will Survive|Demi Lovato|~2014
Wouldn't Change a Thing|Demi Lovato|~2014
Tell Me You Love Me|Demi Lovato|2017
Stone Cold|Demi Lovato|2015
Come & Get It|Selena Gomez|2013
People You Know|Selena Gomez|2020
Slow Down|Selena Gomez|2013
Lose You To Love Me|Selena Gomez|2020
Ojos Tristes|Selena Gomez|2025
Fetish|Selena Gomez|2017
Work from Home|Fifth Harmony|2016
That's My Girl|Fifth Harmony|2016
I'm In Love With a Monster|Fifth Harmony|2015
Worth It|Fifth Harmony|2015
Black Magic|Little Mix|2021
Love Me Like You|Little Mix|2015
Secret Love Song|Little Mix|2015
One I've Been Missing|Little Mix|2019
Dusk Till Dawn|Zayn|2017
Let Me|Zayn|~2021
Alienated|Zayn|2024
Sweat|Zayn|2021
Heaven|Niall Horan|2023
You Could Start A Cult|Niall Horan|2023
This Town|Niall Horan|2016
Attention|Charlie Puth|2017
Marvin Gaye|Charlie Puth|2015
How Long|Charlie Puth|2017
Love Me Like You Do|Ellie Goulding|2015
Still Falling For You|Ellie Goulding|2016
Hate Me|Ellie Goulding|2019
Lights|Ellie Goulding|2010
Your Song|Ellie Goulding|2011
On My Mind|Ellie Goulding|2015
Bad At Love|Halsey|2018
Sorry|Halsey|2022
Could Have Been Me|Halsey|~2018
Control|Halsey|2015
Good Luck, Babe!|Chappell Roan|2024
Pink Pony Club|Chappell Roan|2023
Housewife|Tate McRae|2026
Just Keep Watching|Tate McRae|2025
Sports car|Tate McRae|2025
Kill Bill|SZA|2022
Open Arms|SZA|2022
Saturn|SZA|2024
La fama|Rosalía|2022
BESO|Rosalía|2023
Yo x Ti, Tu x Mi|Rosalía|2019
JUMP|BLACKPINK|2025
Boombayah|BLACKPINK|2018
Kill This Love|BLACKPINK|2019
Shut Down|BLACKPINK|2022
Promiscuous|Nelly Furtado|2006
Maneater|Nelly Furtado|2006
Say It Right|Nelly Furtado|2006
Big Girls Don't Cry (Personal)|Fergie|2007
L.A.LOVE (la la)|Fergie|2017
Clumsy|Fergie|2007
A Little Party Never Killed Nobody (All We Got)|Fergie|~2007
Bubbly|Colbie Caillat|2007
Upside Down|Jack Johnson|2006
I Got You|Jack Johnson|2013
Free Fallin'|John Mayer|2008
Slow Dancing in a Burning Room|John Mayer|2006
Gravity|John Mayer|2006
I Won't Let You Go|James Morrison|2011
In My Dreams|James Morrison|2011
Mercy|Duffy|2008
Syrup & Honey|Duffy|2008
One More Sleep|Leona Lewis|2013
Bleeding Love|Leona Lewis|2007
Better in Time|Leona Lewis|2008
People Help the People|Birdy|2011
Skinny Love|Birdy|2011
When I Close My Eyes|Tom Odell|2025
Black Friday|Tom Odell|2023
Heal|Tom Odell|2013
Someone You Loved|Lewis Capaldi|2018
Before You Go|Lewis Capaldi|2019
Forget Me|Lewis Capaldi|2022
Wild Love|Passenger|2026
Boomerang|Passenger|2026
I'll Be Home|Meghan Trainor|2020
NO|Meghan Trainor|2017
Me Too|Meghan Trainor|2017
New Religion|Bebe Rexha|2026
Sad Girls|Bebe Rexha|2026
Summer Is A State of Mind|Bebe Rexha|2026
I Got You|Bebe Rexha|2016
2002|Anne-Marie|2018
Ciao Adios|Anne-Marie|2017
Unhealthy|Anne-Marie|2023
Lush Life|Zara Larsson|2016
Midnight Sun|Zara Larsson|2025
Fast Emotion|Zara Larsson|~2025
Blue Moon|Zara Larsson|2025
1 Wish|Ava Max|2024
Sweet but Psycho|Ava Max|2018
Kings & Queens|Ava Max|2020
Heather|Conan Gray|~2022
Memories|Conan Gray|2022
The Cut That Always Bleeds|Conan Gray|~2022
Mr. Know It All|Teddy Swims|2026
Lose Control|Teddy Swims|2023
Let Me Down Slowly|Alec Benjamin|2018
Pick Me|Alec Benjamin|2024
Need You Now|Lady A|2010
Just A Kiss|Lady A|~2015
What's Going On|Marvin Gaye|~1982
Distant Lover|Marvin Gaye|~1982
Mercy Mercy Me (The Ecology)|Marvin Gaye|~1982
Sexual Healing|Marvin Gaye|1982
I'm Coming Out|Diana Ross|~1991
Upside Down|Diana Ross|~1991
You Are Everything|Diana Ross|~1991
Baby Love|The Supremes|~1964
My Girl|The Temptations|~1972
Papa Was A Rollin' Stone|The Temptations|1972
I Say a Little Prayer|Aretha Franklin|~1981
Respect|Aretha Franklin|~1981
Think|Aretha Franklin|~1981
(You Make Me Feel Like) A Natural Woman|Aretha Franklin|~1981
(Sittin' On) the Dock of the Bay|Otis Redding|~1962
My Girl|Otis Redding|~1962
I've Been Loving You Too Long|Otis Redding|~1962
I've Got a Woman|Ray Charles|~1961
Don't Let the Sun Catch You Crying|Ray Charles|~1961
Come Rain or Come Shine|Ray Charles|~1961
Hallelujah, I Love Her So|Ray Charles|~1961
It's A Man's, Man's, Man's World|James Brown|~1979
I Got You (I Feel Good)|James Brown|~1979
This Magic Moment|Ben E. King|~1969
Spanish Harlem|Ben E. King|~1969
Let's Stay Together|Al Green|~1969
How Can You Mend a Broken Heart|Al Green|~1969
Ain't No Sunshine|Bill Withers|1971
Lovely Day|Bill Withers|~1971
You're The First, The Last, My Everything|Barry White|1975
Let The Music Play|Barry White|1976
Can't Get Enough Of Your Love, Babe|Barry White|~1975
Killing Me Softly With His Song|Roberta Flack|1973
25th of Last December|Roberta Flack|~1973
Walk on By|Dionne Warwick|~1979
What the World Needs Now Is Love|Dionne Warwick|~1979
What The World Needs Now Is Love|Burt Bacharach|~1979
Sexbomb|Tom Jones|~1993
She's A Lady|Tom Jones|~1993
A Man Without Love|Engelbert Humperdinck|~1970
You Are My Destiny|Paul Anka|~1969
Laughter in the Rain|Neil Sedaka|~1969
California Dreamin'|The Mamas & The Papas|~1962
Dream A Little Dream Of Me|The Mamas & The Papas|~1962
Only You|The Platters|~1954
A Spaceman Came Travelling|Chris de Burgh|1975
So Beautiful|Chris de Burgh|~1975
Shape Of My Heart|Sting|1998
Englishman In New York|Sting|~1996
Fields Of Gold|Sting|1994
Fragile|Sting|~1996
Sledgehammer|Peter Gabriel|~1986
In Your Eyes|Peter Gabriel|~1986
Every Kinda People|Robert Palmer|1978
Love Is All Around|Wet Wet Wet|~1988
When You Say Nothing At All|Ronan Keating|2001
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
The Winner Takes It All|ABBA|1980
Night Fever|Bee Gees|1977
I Am What I Am|Gloria Gaynor|1975
Let's Groove|Earth, Wind & Fire|1981
Strong Enough|Cher|1998
Rock My Heart|Haddaway|1993
Doctor Jones|Aqua|1997
Just Can’t Get Enough|Black Eyed Peas|2010
The Time (Dirty Bit)|Black Eyed Peas|2010
Don’t Stop The Party|Black Eyed Peas|2010
Instant Crush|Daft Punk|2013
Veridis Quo|Daft Punk|2001
Da Funk|Daft Punk|1995
Fresh|Kool & The Gang|1984
Sunny|Boney M.|1976
Thinking of You|Sister Sledge|1978
Gone Gone Gone|David Guetta|2025
You And I, Me And You|David Guetta|2026
Forever Young|David Guetta|2024
The Nights|Avicii|2014
Addicted To You|Avicii|2013
Waiting For Love|Avicii|2015
Moth To A Flame|Swedish House Mafia|2021
Happiness Is So Sad|Swedish House Mafia|2026
One (Your Name)|Swedish House Mafia|2010
This Is What You Came For|Calvin Harris|2016
Outside|Calvin Harris|2014
How Deep Is Your Love|Calvin Harris|2015
My Way|Calvin Harris|2016
Que Calor|Major Lazer|2018
Watch Out For This (Bumaye)|Major Lazer|2013
Powerful|Major Lazer|2015
Get Free|Major Lazer|2012
Titans|Major Lazer|2021
Praying To A God|Mr. Probz|2018
Nothing Really Matters|Mr. Probz|2014
Rockabye|Clean Bandit|2016
Solo|Clean Bandit|2018
Symphony|Clean Bandit|2017
Tick Tock|Clean Bandit|2020
I Miss You|Clean Bandit|2017
Alone, Pt. II|Alan Walker|2019
Alone|Alan Walker|2016
Solitaire|Alan Walker|2026
The Spectre|Alan Walker|2017
Darkside|Alan Walker|2018
Don't Let Me Down|The Chainsmokers|2016
Roses|The Chainsmokers|2015
Paris|The Chainsmokers|2017
I Will Wait For You|The Chainsmokers|2026
#selfie|The Chainsmokers|2014
Headlights|Alok|2022
Deep Down|Alok|2022
Dive Into Me|Alok|2026
Time|Alok|2026
It's Like That|Alok|2026
Sexy And I Know It|LMFAO|2011
La La La|LMFAO|2008
Sorry For Party Rocking|LMFAO|2011
Champagne Showers|LMFAO|2011
Get Back (ASAP)|Alexandra Stan|2005
Bla Bla Bla|Gigi D'Agostino|2000
The Riddle|Gigi D'Agostino|~2000
Your Love (9PM)|ATB|~1999
9Pm (Till I Come)|ATB|1999
Sandstorm|Darude|1999
Something|Lasgo|2011
Ride on Time|Black Box|1990
Sing Hallelujah!|Dr. Alban|~1989
Feel the heat of the night|Masterboy|2006
Think About the Way|Ice MC|~1989
Please Don't Go|Double You|1992
Uh La La La|Alexia|1997
Was a Time|Whigfield|2004
Let the Dream Come True|DJ BoBo|1994
Love Is All Around|DJ BoBo|1994
Coco Jamboo|Mr. President|1996
Nessaja|Scooter|2002
The Logical Song|Scooter|~2002
Now You're Gone|Basshunter|2008
DotA|Basshunter|2006
Everytime We Touch|Cascada|2006
Evacuate The Dancefloor|Cascada|~2006
Sun Is Up|Inna|2011
Amazing|Inna|2010
Hot|Inna|2010
Caliente|Inna|2012
Stereo Love|Edward Maya|2010
This Is My Life|Edward Maya|2010
Ma Meilleure Ennemie|Stromae|2025
Alors on danse|Stromae|2010
L’enfer|Stromae|2022
Santé|Stromae|2021
10:35|Tiësto|2022
The Business|Tiësto|2021
Another Love|Tiësto|2022
The Motto|Tiësto|2021
I Follow Rivers|Tiësto|2025
Need To Feel Loved|Tiësto|2026
Blah Blah Blah|Armin van Buuren|~2026
Take Me Home|Armin van Buuren|~2026
In And Out Of Love|Armin van Buuren|2026
What If I Told You|Armin van Buuren|2026
In the Name of Love|Martin Garrix|2016
Animals|Martin Garrix|2013
Repeat It|Martin Garrix|2026
This Dream Of You|Martin Garrix|2026
Scared to Be Lonely|Martin Garrix|2017
High On Life|Martin Garrix|2018
Stole the Show|Kygo|2015
Firestone|Kygo|2014
Whatever|Kygo|2024
Save My Love|Kygo|2026
Silence|Marshmello|2017
El Merengue|Marshmello|2023
Alone|Marshmello|2016
Here With Me|Marshmello|2019
Clarity|Zedd|2012
Happy Now|Zedd|2018
I Want You To Know|Zedd|2015
Beautiful Now|Zedd|2015
Let Me Love You|DJ Snake|2016
Loco Contigo|DJ Snake|2019
Paradise|DJ Snake|2025
Turn Down for What|DJ Snake|2013
You Know You Like It|DJ Snake|2014
U Are My High|DJ Snake|2021
Make It Bun Dem|Skrillex|2012
First of the Year (Equinox)|Skrillex|2011
Ratata|Skrillex|2023
Supersonic (my existence)|Skrillex|2021
Know U Don't|Diplo|2026
Would U Still Love Me|Diplo|2026
Use Me (Brutal Hearts)|Diplo|2023
Sugar|Robin Schulz|2015
Speechless|Robin Schulz|2018
World Gone Wild|Robin Schulz|2024
In Your Eyes|Robin Schulz|2020
Where Are You Now|Lost Frequencies|2021
Are You With Me|Lost Frequencies|2014
Reality|Lost Frequencies|2015
It's Not Right But It's Okay|Felix Jaehn|2025
Call It Love|Felix Jaehn|2022
Close Your Eyes|Felix Jaehn|2019
Edge of Desire|Jonas Blue|2025
Perfect Strangers|Jonas Blue|2016
Mama|Jonas Blue|2017
Riptide|Sigala|2025
Sweet Lovin'|Sigala|2015
Out out|Joel Corry|2021
U Remind Me|Joel Corry|2026
Hypnotize|Vintage Culture|2026
Peach|Vintage Culture|2026
I Will Find|Vintage Culture|2018
Sun Goes Down|Bruno Martini|2017
Shout|Bruno Martini|2026
Sunshine|Cat Dealers|2017
Gravity|Cat Dealers|2017
Lose Control|Meduza|2019
Piece Of Your Heart|Meduza|2019
Ride It|Regard|2019
Roses|SAINt JHN|2023
The Best Part of Life|SAINt JHN|2023
Belly Dancer|Imanbek|2022
Satisfaction Skank|Fatboy Slim|~2000
Eat Sleep Rave Repeat|Fatboy Slim|~2000
Praise You|Fatboy Slim|2000
Hey Boy Hey Girl|The Chemical Brothers|1999
Galvanize|The Chemical Brothers|2005
Asleep From Day|The Chemical Brothers|1999
Firestarter|The Prodigy|1996
Breathe|The Prodigy|1996
Omen|The Prodigy|2009
Voodoo People|The Prodigy|2005
Extreme Ways|Moby|~1995
Go|Moby|1991
Natural Blues|Moby|2000
Insomnia|Faithless|~1996
God Is a DJ|Faithless|~1996
We Come 1|Faithless|~1996
Born Slippy (Nuxx)|Underworld|~1993
Dark And Long|Underworld|~1993
Red Alert|Basement Jaxx|1999
Virtual Insanity|Jamiroquai|1996
Cosmic Girl|Jamiroquai|1996
Little L|Jamiroquai|2001
Music Sounds Better With You|Stardust|1998
Lady (Hear Me Tonight)|Modjo|2001
Rock This Party (Everybody Dance Now)|Bob Sinclar|~2006
World Hold On (Children of the Sky)|Bob Sinclar|2006
Love Generation|Bob Sinclar|~2006
What I Want Is You|Bob Sinclar|~2006
Call on Me|Eric Prydz|2004
Pjanoo|Eric Prydz|2008
California Dreamin'|Benny Benassi|~2004
Cinema|Benny Benassi|~2004
Hands of Time|Groove Armada|2003
Love’s Theme|Groove Armada|2026
Eple|Röyksopp|2005
Sordid Affair|Röyksopp|~2005
Disco Inferno|The Trammps|~1972
Heaven Must Be Missing An Angel|Tavares|~1979
Blame It on the Boogie|The Jacksons|1978
Can You Feel It|The Jacksons|~1978
Shake Your Body (Down to the Ground)|The Jacksons|~1978
Supernature|Cerrone|1977
Just an Illusion|Imagination|~1977
Music and Lights|Imagination|~1977
La Vie en rose|Grace Jones|~1980
I'm So Excited|The Pointer Sisters|1982
Jump (For My Love)|The Pointer Sisters|~1982
You Sexy Thing|Hot Chocolate|~1976
Timber|Pitbull|2013
International Love|Pitbull|2011
Feel This Moment|Pitbull|~2012
I Know You Want Me (Calle Ocho)|Pitbull|2009
Fireball|Pitbull|2014
Rain Over Me|Pitbull|2011
Leave The World Behind|Axwell|2009
Whatever Turns You On|Axwell|~2009
Feel The Vibe|Axwell|2009
Next to Me|Otto Knows|2015
Runaway (U & I)|Galantis|2014
No Money|Galantis|2016
Heartbreak Anthem|Galantis|2021
Peanut Butter Jelly|Galantis|2015
Clap Snap|Icona Pop|2015
Next Mistake|Icona Pop|2019
I Love It|Icona Pop|2012
These Days|Rudimental|2018
Feel the Love|Rudimental|2012
Send Shots|Rudimental|2026
Latch|Disclosure|2012
You & Me|Disclosure|2014
She’s Gone, Dance On|Disclosure|2024
Ocean Drive|Duke Dumont|2015
Won't Look Back|Duke Dumont|2014
Need U (100%)|Duke Dumont|2013
Cosmic Stardust Disco|Purple Disco Machine|2026
Something On My Mind|Purple Disco Machine|2023
Breaking Me|Topic|2019
Sorry Papi|Topic|2026
Be Your Friend|Cheat Codes|2025
Let Me Hold You (Turn Me On)|Cheat Codes|2016
Am I Wrong|Nico & Vinz|2014
In Your Arms|Nico & Vinz|2014
Camouflage|Milky Chance|2025
Tainted Love|Milky Chance|2021
Synchronize|Milky Chance|2022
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
8 Mile|Eminem|2002
C U When U Get There|Coolio|1995
Hail Mary|2Pac|1996
The Message|Dr. Dre|1999
Best Friend|50 Cent|2005
Sensual Seduction|Snoop Dogg|2007
B Please|Snoop Dogg|1999
Signs|Snoop Dogg|2004
I Wanna Love You|Snoop Dogg|2006
Nasty Girl|The Notorious B.I.G.|~1997
Mo Money Mo Problems|The Notorious B.I.G.|1997
Put Your Head Out|House of Pain|1992
Illusions|Cypress Hill|1995
Campeones|Cypress Hill|~1995
Don't Leave Me|Blackstreet|1996
Creep|TLC|1994
Bills, Bills, Bills|Destiny's Child|1999
Girl on Fire|Alicia Keys|2012
Empire State of Mind Broken Down|Alicia Keys|2009
Un-thinkable (I'm Ready)|Alicia Keys|2009
I Just Wanna Love U (Give It 2 Me)|JAY-Z|2000
Heartless|Kanye West|2008
God Is|Kanye West|2019
Out of my mind|Kanye West|2026
True Love|Kanye West|2022
DJ Got Us Fallin' In Love|USHER|2010
My Boo|USHER|2004
U Remind Me|USHER|2001
Hey Daddy (Daddy's Home)|USHER|2009
Prototype|OutKast|2002
Just A Dream|Nelly|2010
Grillz|Nelly|2005
Sexy Love|Ne-Yo|2005
One In A Million|Ne-Yo|2010
Right Now (Na Na Na)|Akon|2008
I Wanna Love You|Akon|2006
Locked Up|Akon|2003
Kiss Kiss|Chris Brown|2007
Don't Wake Me Up|Chris Brown|2012
Five More Hours|Chris Brown|2015
Residuals|Chris Brown|~2010
Hold On, We're Going Home|Drake|2013
Luther|Kendrick Lamar|2024
Love.|Kendrick Lamar|2017
Panini|Lil Nas X|2019
Tales of dominica|Lil Nas X|2021
Am i dreaming|Lil Nas X|2021
Butterfly effect|Travis Scott|2017
Yosemite|Travis Scott|2018
Free|Post Malone|2026
Take What You Want|Post Malone|2019
Hollywood's Bleeding|Post Malone|2019
Right Round|Flo Rida|2009
Wild Ones|Flo Rida|2011
My House|Flo Rida|2015
Club Can't Handle Me|Flo Rida|2009
Wing$|Macklemore & Ryan Lewis|2011
One|Mary J. Blige|2005
Take Me As I Am|Mary J. Blige|2005
MJB Da MVP|Mary J. Blige|2005
On Bended Knee|Boyz II Men|1994
I'll Make Love To You|Boyz II Men|1994
Bring The Noise|Public Enemy|~1992
Harder Than You Think|Public Enemy|~1992
Express Yourself|N.W.A|~1985
Bop Gun (One Nation)|Ice Cube|1994
I'm fly|Warren G|~1993
Keep on Hustlin'|Warren G|~1993
C.R.E.A.M. (Cash Rules Everything Around Me)|Wu-Tang Clan|1994
Electric Relaxation|A Tribe Called Quest|1993
Check the Rhime|A Tribe Called Quest|1991
Sabotage|Beastie Boys|~1986
Fight For Your Right|Beastie Boys|1986
Intergalactic|Beastie Boys|~1986
Gettin' Jiggy Wit It|Will Smith|~1999
Men In Black|Will Smith|~1999
The Fresh Prince of Bel-Air|DJ Jazzy Jeff & The Fresh Prince|~1998
Walk the Dinosaur|Queen Latifah|2020
One Minute Man|Missy Elliott|~1999
Get Ur Freak On|Missy Elliott|~1999
I'm Really Hot|Missy Elliott|~1999
I Know What You Want|Busta Rhymes|~2008
Holla|Busta Rhymes|~2008
What's It Gonna Be|Busta Rhymes|2008
Livin' It Up|Ja Rule|~2000
Between Me & You|Ja Rule|2000
So Much Pain|Ja Rule|~2000
Only U|Ashanti|2004
Rock Wit U (Awww Baby)|Ashanti|2003
Get Back|Ludacris|2004
Blueberry Yum Yum|Ludacris|~2004
The Potion|Ludacris|~2004
Whatever You Like|T.I.|~2006
Dead And Gone|T.I.|~2006
That's All She Wrote|T.I.|~2006
What You Know|T.I.|2006
Scared of the Dark|Lil Wayne|~2005
How To Love|Lil Wayne|2011
Go DJ|Lil Wayne|2004
Fireman|Lil Wayne|2005
Super Bass|Nicki Minaj|2011
In The Morning|J. Cole|2018
Crooked Smile|J. Cole|~2018
See You Again|Wiz Khalifa|2015
Nothin' on You|B.o.B|2010
So Good|B.o.B|2012
Magic|B.o.B|2010
No Lie|Sean Paul|~2005
(When You Gonna) Give It Up to Me|Sean Paul|2005
Get Busy|Sean Paul|2003
Temperature|Sean Paul|2005
Hey Sexy Lady|Shaggy|~2001
It Wasn't Me|Shaggy|2001
Boom Body|Shaggy|~2001
Could You Be Loved|Bob Marley & The Wailers|~1977
Three Little Birds|Bob Marley & The Wailers|~1977
Is This Love|Bob Marley & The Wailers|~1977
Redemption Song|Bob Marley & The Wailers|~1977
Buffalo Soldier|Bob Marley & The Wailers|~1977
Jamming|Bob Marley & The Wailers|~1977
You Can Get It If You Really Want|Jimmy Cliff|~1992
Reggae Night|Jimmy Cliff|~1992
Hot Shot|Jimmy Cliff|1992
Kingston Town|UB40|~1993
Food For Thought|UB40|~1993
Red Red Wine|UB40|1993
Bad Boys|Inner Circle|~1992
Sweat (A La La La La Long)|Inner Circle|1992
Baby, I Love Your Way|Big Mountain|1999
Johnny B. Goode|Peter Tosh|~1976
Reggae Mylitis|Peter Tosh|~1976
Close To You|Maxi Priest|1992
The Boy Is Mine|Brandy|1998
Full Moon|Brandy|2002
Afrodisiac|Brandy|2003
Angel of Mine|Monica|1998
So Gone|Monica|2002
Try Again|Aaliyah|2001
More Than A Woman|Aaliyah|~2001
We Need A Resolution|Aaliyah|2001
Don't Let Go (Love)|En Vogue|2001
Freek'n You|Jodeci|~1990
My Heart Belongs To U|Jodeci|~1990
Twisted|Keith Sweat|~1991
Nobody|Keith Sweat|~1991
Every Time I Close My Eyes (with Kenny G)|Babyface|~1991
This Is for the Lover In You|Babyface|~1991
Back At One|Brian McKnight|1999
7 Days|Craig David|2000
Walking Away|Craig David|2000
Want to Want Me|Jason Derulo|2015
Take You Dancing|Jason Derulo|2020
Acapulco|Jason Derulo|2021
Don't Wanna Go Home|Jason Derulo|2011
It Girl|Jason Derulo|2011
Na Na|Trey Songz|2014
Can't Help but Wait|Trey Songz|2007
I Need a Girl|Trey Songz|2009
Neighbors Know My Name|Trey Songz|2009
Distance|Omarion|2017
Let Me Love You|Mario|2004
How Do I Breathe|Mario|2007
Just a Friend 2002|Mario|2002
Like a Boy|Ciara|2007
Level Up|Ciara|2018
Love Sex Magic|Ciara|2009
Oh|Ciara|2004
Milkshake 20|Kelis|~2000
Caught Out There|Kelis|2000
Pretty Girl Rock|Keri Hilson|2010
Lose Control (Let Me Down)|Keri Hilson|2010
Pink + White|Frank Ocean|2016
White Ferrari|Frank Ocean|2016
Thinkin Bout You|Frank Ocean|2012
Young Dumb & Broke|Khalid|2017
Satellite|Khalid|2022
Talk|Khalid|2019
Location|Khalid|2016
Glorious|Macklemore|~2009
Good Old Days|Macklemore|~2009
And We Danced|Macklemore|2009
New Direction|Estelle|2025
Come Over|Estelle|2008
Bright Lights Bigger City|CeeLo Green|2010
Keep on Keeping On|Travie McCoy|2014
Stereo Hearts|Gym Class Heroes|2011
The Fighter|Gym Class Heroes|2011
Best Love Song|T-Pain|2011
Can't Believe It|T-Pain|2014
Booty Wurk (One Cheek At a Time)|T-Pain|2014
Beautiful Girls|Sean Kingston|2007
Fire Burning|Sean Kingston|2009
Me Love|Sean Kingston|2008
Replay|Iyaz|2009
So Big|Iyaz|2009
King Without a Crown|Matisyahu|2004
Jerusalem|Matisyahu|2006
Letter Home|Childish Gambino|2011
Feels Like Summer|Childish Gambino|2018
Baby Boy|Childish Gambino|2019
Riot|Childish Gambino|2019
Trade Places|Jack Harlow|2026
Blame On Me|Jack Harlow|2023
Changes|XXXTENTACION|2018
NUMB|XXXTENTACION|2018
BAD!|XXXTENTACION|2018
Whoa (mind in awe)|XXXTENTACION|2018
Alone, part 3|XXXTENTACION|2018
I Try|Macy Gray|1999
Favorite Time Of Year|India.Arie|2015
My Life|Erykah Badu|2000
Didn't Cha Know|Erykah Badu|2000
Unshaken|D'Angelo|2019
Untitled (How Does It Feel)|D'Angelo|2016
Ascension (Don't Ever Wonder)|Maxwell|1996
Sumthin' Sumthin'|Maxwell|1996
Pretty Wings|Maxwell|2009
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
Cambiaré|Luis Fonsi|2026
Bonita|Juanes|~2003
Es Por Ti|Juanes|2002
No Me Dejes Solo|Daddy Yankee|2004
Lo Que Pasó, Pasó|Daddy Yankee|2004
Limbo|Daddy Yankee|2012
Dile|Don Omar|2003
Bandoleros|Don Omar|2005
Dale Don Dale|Don Omar|2003
Salió El Sol|Don Omar|2006
Duele el corazon|Enrique Iglesias|2016
El Perdón (with Enrique Iglesias)|Enrique Iglesias|2015
I Like It|Enrique Iglesias|2010
Ahora Quien|Marc Anthony|1999
Y Hubo Alguien|Marc Anthony|1997
Flor Pálida|Marc Anthony|2013
La Mentira|Luis Miguel|1991
De Camino a la Vereda|Buena Vista Social Club|1997
El Cuarto de Tula|Buena Vista Social Club|1997
Azul|J Balvin|2020
La canción|J Balvin|2019
Ay Vamos|J Balvin|2014
Un dia (one day)|J Balvin|2020
BbY WOW|KAROL G|2026
AGUA|Maluma|2026
Coco loco|Maluma|2023
Corazón|Maluma|2017
Loco x Volver|Maluma|2026
Ella Y Yo|Aventura|2005
Dile al Amor|Aventura|2009
Un Beso|Aventura|2005
Dardos|Romeo Santos|2025
Imitadora|Romeo Santos|2017
Canalla|Romeo Santos|2019
NUEVAYoL|Bad Bunny|2025
CAFé CON RON|Bad Bunny|2025
Ojitos Lindos|Bad Bunny|2022
Vale la Pena|Juan Luis Guerra|1998
Bongo Bong|Manu Chao|1998
Je ne t'aime plus|Manu Chao|1998
Cuando Pase El Temblor|Soda Stereo|1985
En La Ciudad De La Furia|Soda Stereo|1988
El amor después del amor|Fito Páez|1992
Como te extraño mi amor|Café Tacvba|1996
La ingrata|Café Tacvba|1994
Pa' Bailar|Elvis Crespo|~2012
Buena Suerte|Pedro Capó|2020
La Fiesta|Pedro Capó|2022
Canción Bonita|Carlos Vives|2021
La Gota Fria|Carlos Vives|1993
Ando buscando|Carlos Baute|2016
Abrázame Muy Fuerte|Juan Gabriel|1990
Hasta Que Te Conocí|Juan Gabriel|1979
Así Fue|Juan Gabriel|1994
Tan Enamorados|Ricardo Montaner|1987
Bésame|Ricardo Montaner|2001
Bailando Bachata|Chayanne|~2008
Madre Tierra (Oye)|Chayanne|2014
Un Siglo Sin Ti|Chayanne|2003
Y Tú Te Vas|Chayanne|2002
Yo Quería|Cristian Castro|2001
Por Amarte Así|Cristian Castro|1999
El Problema|Ricardo Arjona|2014
Fuiste Tú|Ricardo Arjona|2014
Minutos|Ricardo Arjona|2014
Historia de Taxi|Ricardo Arjona|1994
Si la Ves|Franco De Vita|2004
Tú de Qué Vas|Franco De Vita|2004
Te Amo|Franco De Vita|~2004
Me Dediqué a Perderte|Alejandro Fernández|2004
Como Quien Pierde una Estrella|Alejandro Fernández|2011
Hoy Tengo Ganas De Ti|Alejandro Fernández|2013
El Rey|Vicente Fernández|1995
Acá Entre Nos|Vicente Fernández|1990
Mujeres Divinas|Vicente Fernández|2011
No Me Acuerdo|Thalía|2018
No Me Enseñaste|Thalía|2004
Desde Esa Noche|Thalía|2016
Ni Una Sola Palabra|Paulina Rubio|2006
Yo No Soy Esa Mujer|Paulina Rubio|2000
El Ultimo Adios|Paulina Rubio|2000
Todos Me Miran|Gloria Trevi|2008
El Recuento de los Daños|Gloria Trevi|1994
Vestida De Azúcar|Gloria Trevi|2011
Don't Wanna Lose You|Gloria Estefan|~1993
Save Me Tonight|Jennifer Lopez|~2002
On The Floor|Jennifer Lopez|2011
Ain't Your Mama|Jennifer Lopez|2016
Let's Get Loud|Jennifer Lopez|1999
If You Had My Love|Jennifer Lopez|1999
Jenny from the Block|Jennifer Lopez|2002
Antes que el tiempo se vaya|Fonseca|2026
Que Suerte Tenerte|Fonseca|2024
Eres Mi Sueño|Fonseca|2012
Me Voy|Julieta Venegas|2006
Eres para Mí|Julieta Venegas|2004
Andar Conmigo|Julieta Venegas|2004
Hasta la Raíz|Natalia Lafourcade|2015
Nunca Es Suficiente|Natalia Lafourcade|2015
Soledad y el Mar|Natalia Lafourcade|2017
Dueles|Jesse & Joy|2015
¡Corre!|Jesse & Joy|2011
3 a.m.|Jesse & Joy|2015
A Un Paso De La Luna|Reik|2021
Me Niego|Reik|2018
Amigos Con Derechos|Reik|2019
Indeciso|Reik|2019
Mientes|Camila|2010
Todo Cambió|Camila|2007
Aléjate de Mí|Camila|2010
Coleccionista de Canciones|Camila|2007
Que Lloro|Sin Bandera|2015
Mientes Tan Bien|Sin Bandera|2015
Sirena|Sin Bandera|2003
Rosas|La Oreja de Van Gogh|2004
La Playa|La Oreja de Van Gogh|2004
Jueves|La Oreja de Van Gogh|2008
Si tú no vuelves|Miguel Bosé|1995
Morena mía|Miguel Bosé|2001
¿Quieres Ser Mi Amante?|Camilo Sesto|1974
Vivir Así Es Morir de Amor|Camilo Sesto|1980
El Triste|José José|~1970
La Nave del Olvido|José José|1970
Vamos a Darnos Tiempo|José José|~1970
La Gata Bajo la Lluvia|Rocío Dúrcal|~1991
Como Tu Mujer|Rocío Dúrcal|1991
Hoy Lo Vi Pasar|Rocío Dúrcal|~1991
Olvídame y Pega la Vuelta|Pimpinela|1982
A Esa|Pimpinela|~1982
Mediterraneo|Joan Manuel Serrat|~1974
Cantares|Joan Manuel Serrat|~1974
Y Nos Dieron las Diez|Joaquín Sabina|~1993
Por el Bulevar de los Sueños Rotos|Joaquín Sabina|~1993
Gracias A La Vida|Mercedes Sosa|~1979
Todo Cambia|Mercedes Sosa|~1979
Gracias a la Vida|Violeta Parra|~1961
Ojalá|Silvio Rodríguez|1978
Óleo de Mujer Con Sombrero|Silvio Rodríguez|1978
Guajira guantanamera|Compay Segundo|2003
Chan chan|Compay Segundo|2003
Amor y Control|Rubén Blades|~1986
Te Están Buscando|Rubén Blades|~1986
Lloraras|Oscar D'León|~1984
Detalles|Oscar D'León|~1984
Sin Sentimientos|Grupo Niche|1990
Algo Que Se Quede|Grupo Niche|~1987
Cali Pachanguero|Grupo Niche|1984
Oh Qué Será?|Willie Colón|~1984
Idilio|Willie Colón|~1984
Periódico De Ayer|Héctor Lavoe|~1977
El Cantante|Héctor Lavoe|~1977
Rakata|Wisin & Yandel|2005
Besos Moja2|Wisin & Yandel|~2007
Mayor Que Yo|Wisin & Yandel|2006
Ahora Es|Wisin & Yandel|2008
Hasta el Amanecer|Nicky Jam|2017
El Amante|Nicky Jam|2017
Te Robaré|Nicky Jam|2019
Calor|Nicky Jam|2023
Hiekka|Nicky Jam|2025
Baila Baila Baila|Ozuna|2019
Una Aventura|Ozuna|2026
Dile Que Tu Me Quieres|Ozuna|2017
Se Preparó|Ozuna|2017
El Farsante|Ozuna|2017
Vaina Loca|Ozuna|2018
Yapaque|Farruko|2026
Chillax|Farruko|2015
La Tóxica|Farruko|2020
Passion Whine|Farruko|2016
Yo Voy|Zion & Lennox|~2018
La player (Bandolera)|Zion & Lennox|2018
Otra Vez|Zion & Lennox|2016
Brisa|Zion & Lennox|2022
Vagabundo|Sebastián Yatra|2023
Pareja Del Año|Sebastián Yatra|2021
Tacones Rojos|Sebastián Yatra|2021
Traicionera|Sebastián Yatra|2016
Tutu|Camilo|2019
La Medalla|Camilo|2026
BEBÉ|Camilo|2020
Una Vida Pasada|Camilo|2024
Cuando Nadie Ve|Morat|2018
Cómo Te Atreves|Morat|2016
No Se Va|Morat|2018
Reggaetón Lento (Bailemos)|CNCO|2016
Hey DJ|CNCO|2017
Pretend|CNCO|2019
Te Vi|Piso 21|2018
Volver|Piso 21|2025
Déjala Que Vuelva|Piso 21|2017
Me Llamas|Piso 21|2016
Shower|Becky G|2014
Arranca|Becky G|2023
Sin Pijama|Becky G|2018
Fulanito|Becky G|2021
La Mejor Versión de Mi|Natti Natasha|2019
Desde Hoy|Natti Natasha|2025
Wow bb|Natti Natasha|2022
China|Anuel AA|2019
Amanece|Anuel AA|2018
Secreto|Anuel AA|2019
Ella Quiere Beber|Anuel AA|2018
El Efecto|Rauw Alejandro|2019
Khé?|Rauw Alejandro|2024
Tattoo|Rauw Alejandro|2020
Tú Con Él|Rauw Alejandro|2024
LUNA|Feid|2023
Paradixe|Feid|2026
Bubalu|Feid|2023
La Bachata|Manuel Turizo|2022
La Nota|Manuel Turizo|2020
Una Lady Como Tú|Manuel Turizo|2017
Apambichao|Manuel Turizo|2026
Rechazame|Prince Royce|2014
Corazón Sin Cara|Prince Royce|2013
Carita de Inocente|Prince Royce|2020
La Carretera|Prince Royce|2017
Es Mentiroso|Olga Tañón|2003
Hablando a Tu Corazón|Charly García|~1985
Nos Siguen Pegando Abajo|Charly García|~1985
Matador|Los Fabulosos Cadillacs|1993
Vasos Vacíos|Los Fabulosos Cadillacs|1993
Mal Bicho|Los Fabulosos Cadillacs|2010
Tren Al Sur|Los Prisioneros|1990
Estrechez De Corazón|Los Prisioneros|1990
Devuélveme a mi chica|Hombres G|~1984
El ataque de las chicas cocodrilo|Hombres G|~1984
Venezia|Hombres G|~1984
La flaca|Jarabe de Palo|1996
El lado oscuro|Jarabe de Palo|1996
Depende|Jarabe de Palo|1998
Rastaman- Dita|Molotov|1999
Voto Latino|Molotov|2008
Parasito|Molotov|1999
Latinoamérica|Calle 13|2010
Muerte En Hawaii|Calle 13|2010
La Vuelta Al Mundo|Calle 13|2010
Caraluna|Bacilos|2002
Tabaco y Chanel|Bacilos|2006
Te Voy A Amar|Axel|2011
Amo|Axel|2014
Ciudad Mágica|Tan Biónica|2012
Obsesionario En La Mayor|Tan Biónica|2012
Flaca|Andrés Calamaro|1997
La parte de adelante|Andrés Calamaro|1994
Loco|Andrés Calamaro|2009
Te Lo Agradezco|Kany García|2023
A La Niña Que Fui|Kany García|2026
Y, ¿Si Fuera Ella?|Pablo Alborán|2017
Saturno|Pablo Alborán|2017
Dónde está el amor|Pablo Alborán|2013
El Mismo Sol|Álvaro Soler|2015
La Cintura|Álvaro Soler|2018
Me Rehúso|Danny Ocean|2016
Imagínate|Danny Ocean|2024
Dembow|Danny Ocean|2017
Me Muero|Carlos Rivera|2018
Te Esperaba|Carlos Rivera|2018
Perdiendo la Cabeza|Carlos Rivera|2020
Rosa Pastel|Belanova|2005
Baila Mi Corazón|Belanova|2007
17 Años|Los Ángeles Azules|2013
El Listón De Tu Pelo|Los Ángeles Azules|~2012
Entrega De Amor|Los Ángeles Azules|~2012
Mi Niña Mujer|Los Ángeles Azules|2011
¿Y Cómo Es Él?|José Luis Perales|~1979
Un Velero Llamado Libertad|José Luis Perales|~1979
E ritorno da te|Laura Pausini|2001
Tra te e il mare|Laura Pausini|2001
In assenza di te|Laura Pausini|2001
Una storia importante|Eros Ramazzotti|2004
Se bastasse una canzone|Eros Ramazzotti|2004
Più che puoi|Eros Ramazzotti|~2004
Xdono|Tiziano Ferro|2014
Tardes Negras|Tiziano Ferro|2015
Diamante|Zucchero|1989
Senza Una Donna|Zucchero|~2004
Nel blu dipinto di blu|Domenico Modugno|~1959
Sarà perché ti amo|Ricchi E Poveri|~1979
Ti Amo|Umberto Tozzi|~1987
Tu|Umberto Tozzi|1987
L'italiano|Toto Cutugno|~1984
La Foule|Edith Piaf|~1954
Hymne à l'amour|Edith Piaf|~1954
Milord|Edith Piaf|~1954
Emmenez-moi|Charles Aznavour|~1969
La bohème|Charles Aznavour|~1969
Entre nous|Charles Aznavour|~1969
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
A Pequena Sereia|The Little Mermaid|Under the Sea|Samuel E. Wright|1989
Mulan||I'll Make a Man Out of You|Donny Osmond|1998
Pocahontas||Colors of the Wind|Judy Kuhn|1995
Hércules|Hercules|Go the Distance|Roger Bart|1997
Tarzan||You'll Be in My Heart|Phil Collins|1999
Enrolados|Rapunzel;Tangled|I See the Light|Mandy Moore|2010
Encanto||We Don't Talk About Bruno|Carolina Gaitán|2021
A Princesa e o Sapo|The Princess and the Frog|Almost There|Anika Noni Rose|2009
Mogli: O Menino Lobo|Mogli;The Jungle Book|The Bare Necessities|Phil Harris|1967
Mary Poppins||Supercalifragilisticexpialidocious|Julie Andrews|1964
A Noviça Rebelde|The Sound of Music|Do-Re-Mi|Julie Andrews|1965
O Mágico de Oz|The Wizard of Oz|Over the Rainbow|Judy Garland|1939
Cantando na Chuva|Singin' in the Rain|Singin' in the Rain|Gene Kelly|1952
Casablanca||As Time Goes By|Dooley Wilson|1942
Bonequinha de Luxo|Breakfast at Tiffany's|Moon River|Audrey Hepburn|1961
Pinóquio|Pinocchio|When You Wish Upon a Star|Cliff Edwards|1940
Lilo & Stitch|Lilo e Stitch|Hawaiian Roller Coaster Ride|Mark Keali'i Ho'omalu|2002
Os Aristogatas|The Aristocats;Aristogatas|Ev'rybody Wants to Be a Cat|Phil Harris|1970
Meu Malvado Favorito 2|Meu Malvado Favorito;Despicable Me|Happy|Pharrell Williams|2013
Trolls||Can't Stop the Feeling!|Justin Timberlake|2016
Madagascar||I Like to Move It|Reel 2 Real|2005
Uma Aventura LEGO|The Lego Movie;Lego|Everything Is Awesome|Tegan and Sara|2014
Kung Fu Panda||Kung Fu Fighting|Cee Lo Green|2008
Rio||Real in Rio|Jesse Eisenberg|2011
Anastasia|Anastácia|Once Upon a December|Liz Callaway|1997
O Príncipe do Egito|The Prince of Egypt|When You Believe|Whitney Houston|1998
Space Jam: O Jogo do Século|Space Jam|Fly Like an Eagle|Seal|1996
Homem-Aranha no Aranhaverso|Homem-Aranha;Spider-Man;Aranhaverso|Sunflower|Post Malone|2018
Homem-Aranha|Spider-Man|Hero|Chad Kroeger|2002
Batman Eternamente|Batman Forever;Batman|Kiss from a Rose|Seal|1995
Esquadrão Suicida|Suicide Squad|Heathens|Twenty One Pilots|2016
Pantera Negra|Black Panther|All the Stars|Kendrick Lamar|2018
Pantera Negra: Wakanda para Sempre|Pantera Negra;Wakanda Forever|Lift Me Up|Rihanna|2022
Homem de Ferro|Iron Man|Iron Man|Black Sabbath|2008
Thor: Ragnarok|Thor|Immigrant Song|Led Zeppelin|2017
Demolidor: O Homem sem Medo|Demolidor;Daredevil|Bring Me to Life|Evanescence|2003
Batman: O Cavaleiro das Trevas|Batman;O Cavaleiro das Trevas;The Dark Knight|Why So Serious?|Hans Zimmer|2008
Batman||Batdance|Prince|1989
The Batman|Batman|Something in the Way|Nirvana|2022
Coringa|Joker|Smile|Jimmy Durante|2019
Coringa: Delírio a Dois|Coringa;Joker|That's Entertainment|Lady Gaga|2024
Flash Gordon||Flash's Theme|Queen|1980
Highlander: O Guerreiro Imortal|Highlander|Who Wants to Live Forever|Queen|1986
Quanto Mais Idiota Melhor|Wayne's World|Bohemian Rhapsody|Queen|1992
Coração de Cavaleiro|A Knight's Tale|We Will Rock You|Queen|2001
007: O Espião Que Me Amava|The Spy Who Loved Me;007;James Bond|Nobody Does It Better|Carly Simon|1977
007 contra Goldfinger|Goldfinger;007;James Bond|Goldfinger|Shirley Bassey|1964
007: Na Mira dos Assassinos|A View to a Kill;007;James Bond|A View to a Kill|Duran Duran|1985
007 contra GoldenEye|GoldenEye;007;James Bond|GoldenEye|Tina Turner|1995
007 contra Spectre|Spectre;007;James Bond|Writing's on the Wall|Sam Smith|2015
007: Sem Tempo para Morrer|No Time to Die;007;James Bond|No Time to Die|Billie Eilish|2021
007: Cassino Royale|Casino Royale;007;James Bond|You Know My Name|Chris Cornell|2006
007: Somente para Seus Olhos|For Your Eyes Only;007;James Bond|For Your Eyes Only|Sheena Easton|1981
A Primeira Noite de um Homem|The Graduate|Mrs. Robinson|Simon & Garfunkel|1967
Perdidos na Noite|Midnight Cowboy|Everybody's Talkin'|Harry Nilsson|1969
Sem Destino|Easy Rider|Born to Be Wild|Steppenwolf|1969
Butch Cassidy|Butch Cassidy and the Sundance Kid|Raindrops Keep Fallin' on My Head|B.J. Thomas|1969
Love Story: Uma História de Amor|Love Story|Where Do I Begin|Andy Williams|1970
Nosso Amor de Ontem|The Way We Were|The Way We Were|Barbra Streisand|1973
Nasce uma Estrela (1976)|Nasce uma Estrela;A Star Is Born|Evergreen|Barbra Streisand|1976
Fama|Fame|Fame|Irene Cara|1980
Xanadu||Xanadu|Olivia Newton-John|1980
Os Irmãos Cara de Pau|The Blues Brothers|Everybody Needs Somebody to Love|The Blues Brothers|1980
Gigolô Americano|American Gigolo|Call Me|Blondie|1980
Amor sem Fim|Endless Love|Endless Love|Diana Ross|1981
A Força do Destino|An Officer and a Gentleman|Up Where We Belong|Joe Cocker|1982
A Dama de Vermelho|The Woman in Red|I Just Called to Say I Love You|Stevie Wonder|1984
Paixões Violentas|Against All Odds|Against All Odds (Take a Look at Me Now)|Phil Collins|1984
Karatê Kid II|Karate Kid;Karatê Kid|Glory of Love|Peter Cetera|1986
A História Sem Fim|The NeverEnding Story|The NeverEnding Story|Limahl|1984
O Exterminador do Futuro|The Terminator;Terminator|The Terminator|Brad Fiedel|1984
O Exterminador do Futuro 2|O Exterminador do Futuro;Terminator 2|You Could Be Mine|Guns N' Roses|1991
Os Goonies|The Goonies;Goonies|The Goonies 'R' Good Enough|Cyndi Lauper|1985
O Primeiro Ano do Resto de Nossas Vidas|St. Elmo's Fire|St. Elmo's Fire (Man in Motion)|John Parr|1985
Rocky IV|Rocky;Rocky Balboa|Burning Heart|Survivor|1985
Manequim|Mannequin|Nothing's Gonna Stop Us Now|Starship|1987
La Bamba||La Bamba|Los Lobos|1987
Conta Comigo|Stand by Me|Stand by Me|Ben E. King|1986
Curtindo a Vida Adoidado|Ferris Bueller's Day Off|Oh Yeah|Yello|1986
A Garota de Rosa-Shocking|Pretty in Pink|If You Leave|Orchestral Manoeuvres in the Dark|1986
Cocktail||Kokomo|The Beach Boys|1988
Os Fantasmas Se Divertem|Beetlejuice|Day-O (The Banana Boat Song)|Harry Belafonte|1988
Digam o Que Quiserem|Say Anything|In Your Eyes|Peter Gabriel|1989
Faça a Coisa Certa|Do the Right Thing|Fight the Power|Public Enemy|1989
Robin Hood: O Príncipe dos Ladrões|Robin Hood|(Everything I Do) I Do It for You|Bryan Adams|1991
Mudança de Hábito|Sister Act|I Will Follow Him|Little Peggy March|1992
Perfume de Mulher|Scent of a Woman|Por una Cabeza|Carlos Gardel|1992
Boomerang: O Príncipe das Mulheres|Boomerang|End of the Road|Boyz II Men|1992
Cães de Aluguel|Reservoir Dogs|Stuck in the Middle with You|Stealers Wheel|1992
Filadélfia|Philadelphia|Streets of Philadelphia|Bruce Springsteen|1993
Sintonia de Amor|Sleepless in Seattle|When I Fall in Love|Céline Dion|1993
O Último Grande Herói|Last Action Hero|Big Gun|AC/DC|1993
Uma Babá Quase Perfeita|Mrs. Doubtfire|Dude (Looks Like a Lady)|Aerosmith|1993
Quatro Casamentos e um Funeral|Four Weddings and a Funeral|Love Is All Around|Wet Wet Wet|1994
Caindo na Real|Reality Bites|Stay (I Missed You)|Lisa Loeb|1994
Mentes Perigosas|Dangerous Minds|Gangsta's Paradise|Coolio|1995
Bad Boys||Bad Boys|Inner Circle|1995
Trainspotting: Sem Limites|Trainspotting|Lust for Life|Iggy Pop|1996
Romeu + Julieta|Romeo + Juliet;Romeu e Julieta|Lovefool|The Cardigans|1996
Missão Impossível 2|Missão Impossível;Mission Impossible|Take a Look Around|Limp Bizkit|2000
O Casamento do Meu Melhor Amigo|My Best Friend's Wedding|I Say a Little Prayer|Diana King|1997
Con Air: A Rota da Fuga|Con Air|How Do I Live|Trisha Yearwood|1997
Boogie Nights: Prazer sem Limites|Boogie Nights|Sister Christian|Night Ranger|1997
Cidade dos Anjos|City of Angels|Iris|Goo Goo Dolls|1998
Da Magia à Sedução|Practical Magic|This Kiss|Faith Hill|1998
Dr. Dolittle||Are You That Somebody?|Aaliyah|1998
A Hora do Rush|Rush Hour|War|Edwin Starr|1998
O Grande Lebowski|The Big Lebowski|Just Dropped In (To See What Condition My Condition Was In)|Kenny Rogers|1998
Um Lugar Chamado Notting Hill|Notting Hill|When You Say Nothing at All|Ronan Keating|1999
10 Coisas Que Eu Odeio em Você|10 Things I Hate About You|I Want You to Want Me|Letters to Cleo|1999
Ela É Demais|She's All That|Kiss Me|Sixpence None the Richer|1999
Segundas Intenções|Cruel Intentions|Bitter Sweet Symphony|The Verve|1999
Magnólia|Magnolia|Save Me|Aimee Mann|1999
As Loucas Aventuras de James West|Wild Wild West;James West|Wild Wild West|Will Smith|1999
American Pie: A Primeira Vez É Inesquecível|American Pie|Laid|James|1999
American Pie 2|American Pie|Smooth Criminal|Alien Ant Farm|2001
Austin Powers|Austin Powers: Agente Nada Discreto|Soul Bossa Nova|Quincy Jones|1997
De Olhos Bem Fechados|Eyes Wide Shut|Baby Did a Bad Bad Thing|Chris Isaak|1999
Beleza Americana|American Beauty|Any Other Name|Thomas Newman|1999
As Panteras|Charlie's Angels|Independent Women, Pt. 1|Destiny's Child|2000
Show Bar|Coyote Ugly|Can't Fight the Moonlight|LeAnn Rimes|2000
Quase Famosos|Almost Famous|Tiny Dancer|Elton John|2000
Alta Fidelidade|High Fidelity|Let's Get It On|Marvin Gaye|2000
Psicopata Americano|American Psycho|Hip to Be Square|Huey Lewis & The News|2000
E Aí, Meu Irmão, Cadê Você?|O Brother, Where Art Thou?|I Am a Man of Constant Sorrow|The Soggy Bottom Boys|2000
Moulin Rouge: Amor em Vermelho|Moulin Rouge|Lady Marmalade|Christina Aguilera|2001
Pearl Harbor||There You'll Be|Faith Hill|2001
O Fabuloso Destino de Amélie Poulain|Amélie Poulain;Amelie|La valse d'Amélie|Yann Tiersen|2001
O Diário de Bridget Jones|Bridget Jones's Diary|All by Myself|Jamie O'Neal|2001
O Senhor dos Anéis: A Sociedade do Anel|O Senhor dos Anéis;The Lord of the Rings|May It Be|Enya|2001
O Senhor dos Anéis: O Retorno do Rei|O Senhor dos Anéis;The Lord of the Rings|Into the West|Annie Lennox|2003
Lara Croft: Tomb Raider|Tomb Raider;Lara Croft|Elevation|U2|2001
Donnie Darko||Mad World|Gary Jules|2001
Shrek 2|Shrek|Accidentally in Love|Counting Crows|2004
Vanilla Sky||Good Vibrations|The Beach Boys|2001
Um Amor para Recordar|A Walk to Remember|Only Hope|Mandy Moore|2002
Chicago||All That Jazz|Catherine Zeta-Jones|2002
Um Grande Garoto|About a Boy|Something to Talk About|Badly Drawn Boy|2002
Simplesmente Amor|Love Actually|Christmas Is All Around|Billy Mack|2003
Escola de Rock|School of Rock|School of Rock|School of Rock|2003
Kill Bill: Volume 1|Kill Bill|Bang Bang (My Baby Shot Me Down)|Nancy Sinatra|2003
Encontros e Desencontros|Lost in Translation|Just Like Honey|The Jesus and Mary Chain|2003
Diário de uma Paixão|The Notebook|I'll Be Seeing You|Billie Holiday|2004
De Repente 30|13 Going on 30|Love Is a Battlefield|Pat Benatar|2004
Como Se Fosse a Primeira Vez|50 First Dates|Wouldn't It Be Nice|The Beach Boys|2004
O Fantasma da Ópera|The Phantom of the Opera|The Phantom of the Opera|Andrew Lloyd Webber|2004
Hitch: Conselheiro Amoroso|Hitch|1 Thing|Amerie|2005
O Segredo de Brokeback Mountain|Brokeback Mountain|The Wings|Gustavo Santaolalla|2005
Dreamgirls: Em Busca de um Sonho|Dreamgirls|Listen|Beyoncé|2006
O Diabo Veste Prada|The Devil Wears Prada|Suddenly I See|KT Tunstall|2006
Pequena Miss Sunshine|Little Miss Sunshine|Super Freak|Rick James|2006
Velozes e Furiosos: Desafio em Tóquio|Velozes e Furiosos;Tokyo Drift|Tokyo Drift|Teriyaki Boyz|2006
Velozes e Furiosos 5: Operação Rio|Velozes e Furiosos;Fast Five|Danza Kuduro|Don Omar|2011
Happy Feet: O Pinguim|Happy Feet|The Song of the Heart|Prince|2006
High School Musical||Breaking Free|Troy|2006
High School Musical 2|High School Musical|What Time Is It|High School Musical Cast|2007
Transformers||What I've Done|Linkin Park|2007
Juno||Anyone Else But You|The Moldy Peaches|2007
Apenas uma Vez|Once|Falling Slowly|Glen Hansard|2007
Encantada|Enchanted|That's How You Know|Amy Adams|2007
Na Natureza Selvagem|Into the Wild|Society|Eddie Vedder|2007
PS: Eu Te Amo|PS I Love You|Same Mistake|James Blunt|2007
Hairspray: Em Busca da Fama|Hairspray|You Can't Stop the Beat|Nikki Blonsky|2007
Quem Quer Ser um Milionário?|Slumdog Millionaire|Jai Ho|A.R. Rahman|2008
Crepúsculo: Lua Nova|Crepúsculo;Lua Nova;New Moon;Twilight|Possibility|Lykke Li|2009
Crepúsculo: Eclipse|Crepúsculo;Eclipse;Twilight|Neutron Star Collision|Muse|2010
Se Beber, Não Case|The Hangover|Right Round|Flo Rida|2009
500 Dias com Ela|(500) Days of Summer;500 Days of Summer|You Make My Dreams|Daryl Hall & John Oates|2009
Watchmen||The Times They Are A-Changin'|Bob Dylan|2009
Avatar||I See You|Leona Lewis|2009
Hannah Montana: O Filme|Hannah Montana|The Climb|Miley Cyrus|2009
Tron: O Legado|Tron|Derezzed|Daft Punk|2010
Burlesque||Show Me How You Burlesque|Christina Aguilera|2010
Scott Pilgrim contra o Mundo|Scott Pilgrim|Black Sheep|Metric|2010
Drive||Nightcall|Kavinsky|2011
Intocáveis|Intouchables|Una Mattina|Ludovico Einaudi|2011
A Saga Crepúsculo: Amanhecer|Crepúsculo;Amanhecer;Twilight|It Will Rain|Bruno Mars|2011
A Escolha Perfeita|Pitch Perfect|Cups|Anna Kendrick|2012
Jogos Vorazes|The Hunger Games|Safe & Sound|Taylor Swift|2012
Jogos Vorazes: A Esperança|Jogos Vorazes;The Hunger Games;Mockingjay|The Hanging Tree|James Newton Howard|2014
Os Miseráveis|Les Misérables|I Dreamed a Dream|Anne Hathaway|2012
Django Livre|Django Unchained|Django|Luis Bacalov|2012
As Vantagens de Ser Invisível|The Perks of Being a Wallflower|Heroes|David Bowie|2012
Magic Mike||Pony|Ginuwine|2012
O Grande Gatsby|The Great Gatsby|Young and Beautiful|Lana Del Rey|2013
Divergente|Divergent|Beating Heart|Ellie Goulding|2014
A Culpa É das Estrelas|The Fault in Our Stars|Boom Clap|Charli xcx|2014
Se Eu Ficar|If I Stay|Today|Willamette Stone|2014
Mesmo Se Nada Der Certo|Begin Again|Lost Stars|Adam Levine|2014
Whiplash: Em Busca da Perfeição|Whiplash|Whiplash|Hank Levy|2014
Kingsman: Serviço Secreto|Kingsman|Free Bird|Lynyrd Skynyrd|2014
Cinquenta Tons de Cinza|Fifty Shades of Grey;50 Tons de Cinza|Love Me Like You Do|Ellie Goulding|2015
Cinquenta Tons Mais Escuros|Fifty Shades Darker;50 Tons Mais Escuros|I Don't Wanna Live Forever|ZAYN|2017
Cidades de Papel|Paper Towns|To the Top|Twin Shadow|2015
Deadpool||Angel of the Morning|Juice Newton|2016
Deadpool 2|Deadpool|Ashes|Céline Dion|2018
Deadpool & Wolverine|Deadpool|Bye Bye Bye|*NSYNC|2024
Guardiões da Galáxia Vol. 2|Guardiões da Galáxia;Guardians of the Galaxy|Mr. Blue Sky|Electric Light Orchestra|2017
Em Ritmo de Fuga|Baby Driver|Bellbottoms|The Jon Spencer Blues Explosion|2017
Me Chame pelo Seu Nome|Call Me by Your Name|Mystery of Love|Sufjan Stevens|2017
It: A Coisa|It|Bust a Move|Young MC|2017
Bohemian Rhapsody||Somebody to Love|Queen|2018
Rocketman||(I'm Gonna) Love Me Again|Elton John|2019
Yesterday||Yesterday|The Beatles|2019
Frozen 2|Frozen|Into the Unknown|Idina Menzel|2019
O Rei Leão (2019)|O Rei Leão;The Lion King|Spirit|Beyoncé|2019
Era uma Vez em... Hollywood|Once Upon a Time in Hollywood|Good Thing|Paul Revere & The Raiders|2019
Cruella||Call me Cruella|Florence + The Machine|2021
Top Gun: Maverick|Top Gun;Maverick|Hold My Hand|Lady Gaga|2022
Elvis||Vegas|Doja Cat|2022
Wicked||Defying Gravity|Cynthia Erivo|2024
Super Mario Bros.: O Filme|Super Mario Bros;Mario|Peaches|Jack Black|2023
Barbie: O Filme|Barbie|I'm Just Ken|Ryan Gosling|2023
Wonka||Pure Imagination|Timothée Chalamet|2023
A Fantástica Fábrica de Chocolate|Willy Wonka;Charlie and the Chocolate Factory|Pure Imagination|Gene Wilder|1971
Twisters||Ain't No Love in Oklahoma|Luke Combs|2024
Guerreiras do K-Pop|KPop Demon Hunters|Golden|HUNTR/X|2025
F1: O Filme|F1|Lose My Mind|Don Toliver|2025
2001: Uma Odisseia no Espaço|2001;A Space Odyssey|Also sprach Zarathustra|Richard Strauss|1968
Psicose|Psycho|The Murder|Bernard Herrmann|1960
Apocalypse Now||Ride of the Valkyries|Richard Wagner|1979
Golpe de Mestre|The Sting|The Entertainer|Marvin Hamlisch|1973
Cinema Paradiso||Cinema Paradiso|Ennio Morricone|1988
A Missão|The Mission|Gabriel's Oboe|Ennio Morricone|1986
Era uma Vez no Oeste|Once Upon a Time in the West|The Man With The Harmonica|Ennio Morricone|1968
Por um Punhado de Dólares|A Fistful of Dollars|A Fistful of Dollars|Ennio Morricone|1964
Doutor Jivago|Doctor Zhivago|Lara's Theme|Maurice Jarre|1965
Zorba, o Grego|Zorba the Greek|Zorba's Dance|Mikis Theodorakis|1964
Blade Runner: O Caçador de Androides|Blade Runner|Blade Runner (End Titles)|Vangelis|1982
1492: A Conquista do Paraíso|1492|Conquest of Paradise|Vangelis|1992
A Lista de Schindler|Schindler's List|Theme from Schindler's List|John Williams|1993
Esqueceram de Mim|Home Alone|Somewhere in My Memory|John Williams|1990
Coração Valente|Braveheart|For the Love of a Princess|James Horner|1995
O Piano|The Piano|The Heart Asks Pleasure First|Michael Nyman|1993
Edward Mãos de Tesoura|Edward Scissorhands|Ice Dance|Danny Elfman|1990
O Estranho Mundo de Jack|The Nightmare Before Christmas|This Is Halloween|Danny Elfman|1993
Up: Altas Aventuras|Up|Married Life|Michael Giacchino|2009
Os Incríveis|The Incredibles|The Incredits|Michael Giacchino|2004
Como Treinar o Seu Dragão|How to Train Your Dragon|Test Drive|John Powell|2010
A Viagem de Chihiro|Spirited Away|One Summer's Day|Joe Hisaishi|2001
Meu Amigo Totoro|My Neighbor Totoro|My Neighbor Totoro|Joe Hisaishi|1988
O Castelo Animado|Howl's Moving Castle|Merry-Go-Round of Life|Joe Hisaishi|2004
Requiem para um Sonho|Requiem for a Dream|Lux Aeterna|Clint Mansell|2000
Oppenheimer||Can You Hear The Music|Ludwig Göransson|2023
Duna|Dune|Paul's Dream|Hans Zimmer|2021
O Código Da Vinci|The Da Vinci Code|Chevaliers de Sangreal|Hans Zimmer|2006
Jogos Mortais|Saw|Hello Zepp|Charlie Clouser|2004
Extermínio|28 Days Later|In the House, In a Heartbeat|John Murphy|2002
Suspiria||Suspiria|Goblin|1977
Rei Arthur: A Lenda da Espada|King Arthur|The Devil & The Huntsman|Sam Lee|2017
Os Bons Companheiros|Goodfellas|Layla|Derek & The Dominos|1990
Os Infiltrados|The Departed|I'm Shipping Up to Boston|Dropkick Murphys|2006
Scarface||Scarface (Push It to the Limit)|Paul Engemann|1983
Dois Filhos de Francisco|2 Filhos de Francisco|No Dia em Que Eu Saí de Casa|Zezé Di Camargo & Luciano|2005
Orfeu Negro|Orfeu do Carnaval;Black Orpheus|Manhã de Carnaval|Luiz Bonfá|1959
Eu Tu Eles|Eu, Tu, Eles|Esperando na Janela|Gilberto Gil|2000
Cazuza: O Tempo Não Para|Cazuza|O Tempo Não Para|Cazuza|2004
Somos Tão Jovens||Tempo Perdido|Legião Urbana|2013
Faroeste Caboclo||Faroeste Caboclo|Legião Urbana|2013
Tim Maia||Não Quero Dinheiro|Tim Maia|2014
Elis||Como Nossos Pais|Elis Regina|2016
Gonzaga: De Pai pra Filho|Gonzaga|Asa Branca|Luiz Gonzaga|2012
Ainda Estou Aqui||É Preciso Dar um Jeito, Meu Amigo|Erasmo Carlos|2024
Dona Flor e Seus Dois Maridos|Dona Flor|O Que Será|Simone|1976
Bye Bye Brasil||Bye Bye, Brasil|Chico Buarque|1979
Menino do Rio||Menino do Rio|Baby do Brasil|1981
Bete Balanço||Bete Balanço|Barão Vermelho|1984
Minha Fama de Mau||Minha Fama de Mau|Erasmo Carlos|2019
Aquarius||Hoje|Taiguara|2016
Bacurau||Não Identificado|Gal Costa|2019
Maluco Beleza: Raul Seixas|Raul Seixas: O Início, o Fim e o Meio|Maluco Beleza|Raul Seixas|2012
Dawson's Creek||I Don't Want to Wait|Paula Cole|1998
Barrados no Baile|Beverly Hills 90210|Beverly Hills, 90210|John Davis|1990
Gilmore Girls|Tal Mãe, Tal Filha|Where You Lead|Carole King|2000
Gossip Girl|A Garota do Blog|Young Folks|Peter Bjorn and John|2007
One Tree Hill|Lances da Vida|I Don't Want to Be|Gavin DeGraw|2003
Pretty Little Liars|Maldosas|Secret|The Pierces|2010
The Vampire Diaries|Diários de um Vampiro|Never Say Never|The Fray|2009
True Blood||Bad Things|Jace Everett|2008
Dexter||Dexter Main Title|Rolfe Kent|2006
Mad Men||A Beautiful Mine|RJD2|2007
Weeds||Little Boxes|Malvina Reynolds|2005
Lost||Make Your Own Kind of Music|Mama Cass|2004
Prison Break||Prison Break Theme|Ramin Djawadi|2005
24 Horas|24|24 Theme|Sean Callery|2001
CSI: Miami|CSI|Won't Get Fooled Again|The Who|2002
CSI: NY|CSI;CSI Nova York|Baba O'Riley|The Who|2004
NCIS||NCIS Theme|Numeriklab|2003
Lei & Ordem|Law & Order;Lei e Ordem|Law & Order|Mike Post|1990
The Walking Dead||The Walking Dead|Bear McCreary|2010
Sons of Anarchy||This Life|Curtis Stigers|2008
True Detective||Far from Any Road|The Handsome Family|2014
Better Call Saul||Better Call Saul Main Title Theme|Little Barrie|2015
Narcos||Tuyo|Rodrigo Amarante|2015
Orange Is the New Black||You've Got Time|Regina Spektor|2013
House of Cards||House of Cards Main Title Theme|Jeff Beal|2013
Westworld||Main Title Theme - Westworld|Ramin Djawadi|2016
Suits|Homens de Terno|Greenback Boogie|Ima Robot|2011
The Last of Us||The Last of Us|Gustavo Santaolalla|2023
The Witcher||Toss a Coin to Your Witcher|Sonya Belousova|2019
The Mandalorian|Mandaloriano|The Mandalorian|Ludwig Göransson|2019
Pacificador|Peacemaker|Do Ya Wanna Taste It|Wig Wam|2022
Arcane||Enemy|Imagine Dragons|2021
Bridgerton||Wildest Dreams|Duomo|2020
Round 6|Squid Game|Way Back then|jung jaeil|2021
Euphoria||All for Us|Labrinth|2019
Ted Lasso||Ted Lasso Theme|Marcus Mumford|2020
The White Lotus||Aloha!|Cristobal Tapia de Veer|2021
Severance|Ruptura|Main Titles (Severance)|Theodore Shapiro|2022
Dark||Goodbye|Apparat|2017
Daisy Jones & The Six|Daisy Jones|Look At Us Now (Honeycomb)|Daisy Jones & The Six|2023
Glee||Don't Stop Believin'|Glee Cast|2009
Nashville||A Life That's Good|Nashville Cast|2012
Empire|Empire: Fama e Poder|You're So Beautiful|Empire Cast|2015
Twin Peaks||Falling|Julee Cruise|1990
Miami Vice||Miami Vice Theme|Jan Hammer|1984
Esquadrão Classe A|The A-Team|The A-Team|Mike Post|1983
Super Máquina|Knight Rider|Knight Rider|Stu Phillips|1982
Magnum|Magnum P.I.|Theme from Magnum P.I.|Mike Post|1980
Havaí 5-0|Hawaii Five-O;Hawaii Five-0|Hawaii Five-O|The Ventures|1968
SWAT|S.W.A.T.|Theme from S.W.A.T.|Rhythm Heritage|1975
O Barco do Amor|The Love Boat|Love Boat|Jack Jones|1977
Happy Days||Happy Days|Pratt & McClain|1974
Cheers||Where Everybody Knows Your Name|Gary Portnoy|1982
Anos Incríveis|The Wonder Years|With a Little Help from My Friends|Joe Cocker|1988
Três É Demais: Fuller House|Fuller House|Everywhere You Look (The Fuller House Theme)|Carly Rae Jepsen|2016
Um Amor de Família|Married with Children|Love and Marriage|Frank Sinatra|1987
Seinfeld||Seinfeld Theme|Jonathan Wolff|1989
Ally McBeal|Ally McBeal: Minha Vida de Solteira|Searchin' My Soul|Vonda Shepard|1997
Malcolm|Malcolm in the Middle|Boss of Me|They Might Be Giants|2000
Scrubs|Scrubs: Médicos e Estagiários|Superman|Lazlo Bane|2001
Monk|Monk: Um Detetive Diferente|It's a Jungle Out There|Randy Newman|2002
Desperate Housewives|Donas de Casa Desesperadas|Desperate Housewives Theme|Danny Elfman|2004
Todo Mundo Odeia o Chris|Everybody Hates Chris|You Can't Hide from Yourself|Teddy Pendergrass|2005
How I Met Your Mother||Hey Beautiful|The Solids|2005
Community||At Least It Was Here|The 88|2009
New Girl||Hey Girl|Zooey Deschanel|2011
Two Broke Girls|2 Broke Girls|Second Chance|Peter Bjorn and John|2011
Black Mirror: San Junipero|San Junipero;Black Mirror|Heaven Is a Place on Earth|Belinda Carlisle|2016
Doctor Who||Doctor Who Theme|Murray Gold|1963
Star Trek|Jornada nas Estrelas|Theme from Star Trek|Alexander Courage|1966
The Monkees||(Theme From) The Monkees|The Monkees|1966
A Família Addams|The Addams Family|The Addams Family Theme|Vic Mizzy|1964
A Feiticeira|Bewitched|Bewitched|Steve Lawrence|1964
As Tartarugas Ninja|Tartarugas Ninja;Teenage Mutant Ninja Turtles|Ninja Rap|Vanilla Ice|1991
Dragon Ball Z|Dragon Ball|Cha-La Head-Cha-La|Hironobu Kageyama|1989
Naruto||Haruka Kanata|ASIAN KUNG-FU GENERATION|2002
Naruto Shippuden|Naruto|Blue Bird|Ikimonogakari|2007
Ataque dos Titãs|Attack on Titan;Shingeki no Kyojin|Guren no Yumiya|Linked Horizon|2013
Demon Slayer|Kimetsu no Yaiba|Gurenge|LiSA|2019
Death Note||the WORLD|Nightmare|2006
Neon Genesis Evangelion|Evangelion|The Cruel Angel's Thesis|Yoko Takahashi|1995
One Piece||We Are!|Hiroshi Kitadani|1999
Cowboy Bebop||Tank!|Seatbelts|1998
Fullmetal Alchemist: Brotherhood|Fullmetal Alchemist|again|YUI|2009
Tokyo Ghoul||unravel|TK from Ling tosite sigure|2014
Jujutsu Kaisen||Kaikai Kitan|Eve|2020
Chainsaw Man||KICK BACK|Kenshi Yonezu|2022
Oshi no Ko||Idol|YOASOBI|2023
Your Name|Kimi no Na wa|Zenzenzense|RADWIMPS|2016
Bob Esponja|Bob Esponja Calça Quadrada;SpongeBob SquarePants;SpongeBob|SpongeBob SquarePants Theme|Avril Lavigne|1999
Phineas e Ferb|Phineas and Ferb|Today Is Gonna Be a Great Day|Bowling for Soup|2007
Kim Possible||Call Me, Beep Me!|Christina Milian|2002
As Visões da Raven|That's So Raven|That's So Raven (Theme Song)|Raven-Symoné|2003
Hannah Montana||The Best of Both Worlds|Hannah Montana|2006
Camp Rock||This Is Me|Demi Lovato|2008
Violetta||En Mi Mundo|TINI|2012
Soy Luna|Sou Luna|Alas|Elenco de Soy Luna|2016
Rebelde||Rebelde|RBD|2004
iCarly||Leave It All to Me|Miranda Cosgrove|2007
Brilhante Victória|Victorious|Make It Shine|Victorious Cast|2010
Big Time Rush||Big Time Rush|Big Time Rush|2009
Steven Universo|Steven Universe|We Are the Crystal Gems|Steven Universe|2013
Rick and Morty||Rick and Morty Theme|Rick and Morty|2013
South Park||South Park Theme|Primus|1997
Os Muppets|The Muppet Show;The Muppets|The Muppet Show Theme|The Muppets|1976
Vila Sésamo|Sesame Street|Sesame Street Theme|Sesame Street|1969
Sítio do Picapau Amarelo||Sítio do Pica-Pau Amarelo|Gilberto Gil|1977
Malhação||Assim Caminha a Humanidade|Lulu Santos|1995
A Grande Família||A Grande Família|Dudu Nobre|2001
Chiquititas||Remexe|Chiquititas|1997
Anos Rebeldes||Baby|Gal Costa|1992
Anos Dourados||Anos Dourados|Maria Bethânia|1986
Coisa Mais Linda||The Girl from Ipanema|Amy Winehouse|2019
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
    nomesFilmes: FILMES.map((x) => ({ n: x.f, al: x.al })).concat(FILMES_EXTRA.filter((n) => !FILMES.some((x) => x.f === n || x.al.includes(n))).map((n) => ({ n, al: [] }))),
    cats: { raiz: 'Sertanejo raiz', romantico: 'Sertanejo anos 80 e 90', universitario: 'Sertanejo universitário', atual: 'Sertanejo atual', rocknac: 'Rock nacional', popnac: 'Pop nacional', mpb: 'MPB e bossa nova', romnac: 'Românticas e jovem guarda', samba: 'Samba', pagode: 'Pagode', axe: 'Axé', forro: 'Forró e piseiro', reggaerap: 'Reggae e rap nacional', funk: 'Funk', rockcl: 'Rock clássico', rocknovo: 'Rock anos 90 em diante', pop: 'Pop internacional', dance: 'Disco e dance', rap: 'Rap e R&B', latina: 'Latinas', umso: 'One hit wonders' },
    grupos: { Brasil: ['raiz', 'romantico', 'universitario', 'atual', 'rocknac', 'popnac', 'mpb', 'romnac', 'samba', 'pagode', 'axe', 'forro', 'reggaerap', 'funk'], Internacional: ['rockcl', 'rocknovo', 'pop', 'dance', 'rap', 'latina'], Especial: ['umso'] },
    tem: (m, cats) => !cats.length || cats.includes(m.cat) || (m.umso && cats.includes('umso')),
    dificuldades: { todas: 'Todas', facil: 'Fácil', medio: 'Médio', dificil: 'Difícil' },
    nivel: (m, d) => !d || d === 'todas' || !m.niv || m.niv === d,   // m.niv vem de popular.js
    decadas: { 70: 'Até os anos 70', 80: 'Anos 80', 90: 'Anos 90', 2000: 'Anos 2000', 2010: '2010 em diante' },
    decada: (ano) => ano < 1980 ? '70' : ano < 1990 ? '80' : ano < 2000 ? '90' : ano < 2010 ? '2000' : '2010',
  };
})(typeof window !== 'undefined' ? window : globalThis);
