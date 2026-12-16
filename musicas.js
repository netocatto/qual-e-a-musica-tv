// Acervo do jogo. Uma música por linha: Título|Artista|Ano
// Para incluir músicas, é só acrescentar linhas. O jogo procura a prévia no Deezer na hora.
// Confira se tudo é encontrado abrindo confere.html.
(function (G) {
  'use strict';
  const lista = (cat, txt) => txt.trim().split('\n').map((l) => { const [t, a, ano] = l.split('|'); return { t, a, ano: +ano, cat }; });
  const MUSICAS = [].concat(
    lista('sertanejo', `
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
Estrada da Vida|Milionário & José Rico|1977
Telefone Mudo|Trio Parada Dura|1983
As Andorinhas|Trio Parada Dura|1985
Boate Azul|Bruno & Marrone|2001
Dormi na Praça|Bruno & Marrone|2001
Choram as Rosas|Bruno & Marrone|2004
Vida Vazia|Bruno & Marrone|2005
Nuvem de Lágrimas|Fafá de Belém|1989
Romaria|Renato Teixeira|1977
Tocando em Frente|Almir Sater|1991
Estoy Enamorado|Donato & Estéfano|1995
Sinônimos|Zé Ramalho|2004
Saudade da Minha Terra|Chitãozinho & Xororó|1996
Cabocla Tereza|Tonico & Tinoco|1960
O Menino da Porteira|Sérgio Reis|1973
Panela Velha|Sérgio Reis|1983
Ai Se Eu Te Pego|Michel Teló|2011
Fugidinha|Michel Teló|2010
Balada|Gusttavo Lima|2011
Apelido Carinhoso|Gusttavo Lima|2017
Bloqueado|Gusttavo Lima|2021
Meteoro|Luan Santana|2009
Te Vivo|Luan Santana|2011
Escreve Aí|Luan Santana|2015
Chora, Me Liga|João Bosco & Vinícius|2009
Infiel|Marília Mendonça|2016
Eu Sei de Cor|Marília Mendonça|2016
Supera|Marília Mendonça|2019
Ciumeira|Marília Mendonça|2018
Graveto|Marília Mendonça|2020
50 Reais|Naiara Azevedo|2016
Medo Bobo|Maiara & Maraisa|2016
10%|Maiara & Maraisa|2015
Largado às Traças|Zé Neto & Cristiano|2018
Notificação Preferida|Zé Neto & Cristiano|2018
Propaganda|Jorge & Mateus|2018
Sosseguei|Jorge & Mateus|2015
Pode Chorar|Jorge & Mateus|2007
Amo Noite e Dia|Jorge & Mateus|2010
Liberdade Provisória|Henrique & Juliano|2020
Cuida Bem Dela|Henrique & Juliano|2014
Vidinha de Balada|Henrique & Juliano|2017
Domingo de Manhã|Marcos & Belutti|2014
Camaro Amarelo|Munhoz & Mariano|2012
Homem de Família|Gusttavo Lima|2016
Fada|Victor & Leo|2007
Borboletas|Victor & Leo|2008
Tem Que Ser Você|Victor & Leo|2007
Leilão|César Menotti & Fabiano|2005
Nosso Quadro|Ana Castela|2023
Pipoco|Ana Castela|2022
Leão|Marília Mendonça|2022
Batom de Cereja|Israel & Rodolffo|2021
Arranhão|Henrique & Juliano|2021
`),
    lista('popbr', `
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
Pintura Íntima|Kid Abelha|1983
Como Eu Quero|Kid Abelha|1984
Lágrimas e Chuva|Kid Abelha|1985
Nada Sei|Kid Abelha|2002
Olhar 43|RPM|1985
Rádio Pirata|RPM|1985
Whisky a Go Go|Roupa Nova|1984
Dona|Roupa Nova|1985
Você Não Soube Me Amar|Blitz|1982
Inútil|Ultraje a Rigor|1985
Nós Vamos Invadir Sua Praia|Ultraje a Rigor|1985
Infinita Highway|Engenheiros do Hawaii|1987
Era um Garoto Que Como Eu Amava os Beatles e os Rolling Stones|Engenheiros do Hawaii|1990
Primeiros Erros|Kiko Zambianchi|1985
À Sua Maneira|Capital Inicial|2002
Natasha|Capital Inicial|2000
Música Urbana|Capital Inicial|1986
Garota Nacional|Skank|1996
Vou Deixar|Skank|2003
Jackie Tequila|Skank|1994
Resposta|Skank|1998
Sutilmente|Skank|2008
Fácil|Jota Quest|1998
Só Hoje|Jota Quest|2002
Dias Melhores|Jota Quest|2000
Na Moral|Jota Quest|2002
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
Onde Você Mora?|Cidade Negra|1994
A Estrada|Cidade Negra|1998
Malandragem|Cássia Eller|1994
O Segundo Sol|Cássia Eller|1999
Metamorfose Ambulante|Raul Seixas|1973
Maluco Beleza|Raul Seixas|1977
Gita|Raul Seixas|1974
Cowboy Fora da Lei|Raul Seixas|1987
Ovelha Negra|Rita Lee|1975
Lança Perfume|Rita Lee|1980
Amor e Sexo|Rita Lee|2003
O Descobridor dos Sete Mares|Tim Maia|1983
Não Quero Dinheiro|Tim Maia|1971
Gostava Tanto de Você|Tim Maia|1973
Me Dê Motivo|Tim Maia|1983
Detalhes|Roberto Carlos|1971
Como É Grande o Meu Amor por Você|Roberto Carlos|1967
Emoções|Roberto Carlos|1981
Esse Cara Sou Eu|Roberto Carlos|2012
Vamos Fugir|Skank|2004
Velha Infância|Tribalistas|2002
Já Sei Namorar|Tribalistas|2002
Amor I Love You|Marisa Monte|2000
Ainda Bem|Marisa Monte|2011
Trem-Bala|Ana Vilela|2017
Dona de Mim|IZA|2018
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
Derê|Belo|2000
Reinventar|Belo|2006
Temporal|Art Popular|1996
Caraca, Muleke!|Thiaguinho|2013
Ousadia e Alegria|Thiaguinho|2012
Deixa Acontecer|Grupo Revelação|2002
Coração Radiante|Grupo Revelação|2002
Sorria Que Eu Estou Te Filmando|Os Travessos|2000
Camarão Que Dorme a Onda Leva|Zeca Pagodinho|1986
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
Esperando na Janela|Gilberto Gil|2000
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
Asa Branca|Luiz Gonzaga|1947
O Xote das Meninas|Luiz Gonzaga|1953
Eu Só Quero um Xodó|Dominguinhos|1973
Explode Coração|Maria Bethânia|1978
Reconvexo|Maria Bethânia|1989
Baby|Gal Costa|1969
Festa do Interior|Gal Costa|1981
Espumas ao Vento|Fagner|1997
Borbulhas de Amor|Fagner|1991
Deslizes|Fagner|1987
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
Sangue Latino|Secos & Molhados|1973
O Vira|Secos & Molhados|1973
Homem com H|Ney Matogrosso|1981
Vambora|Adriana Calcanhotto|1998
Devolva-me|Adriana Calcanhotto|2000
À Primeira Vista|Chico César|1995
Mama África|Chico César|1995
Catedral|Zélia Duncan|1994
Todo Azul do Mar|14 Bis|1983
`),
    lista('inter', `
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
Dancing Queen|ABBA|1976
Stayin' Alive|Bee Gees|1977
I Will Survive|Gloria Gaynor|1978
September|Earth, Wind & Fire|1978
Highway to Hell|AC/DC|1979
Back in Black|AC/DC|1980
Thunderstruck|AC/DC|1990
Billie Jean|Michael Jackson|1982
Beat It|Michael Jackson|1982
Thriller|Michael Jackson|1982
Black or White|Michael Jackson|1991
Like a Virgin|Madonna|1984
La Isla Bonita|Madonna|1986
Girls Just Want to Have Fun|Cyndi Lauper|1983
Take on Me|a-ha|1985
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
Never Gonna Give You Up|Rick Astley|1987
Sweet Dreams (Are Made of This)|Eurythmics|1983
Careless Whisper|George Michael|1984
Time After Time|Cyndi Lauper|1983
I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston|1987
Total Eclipse of the Heart|Bonnie Tyler|1983
Enter Sandman|Metallica|1991
Nothing Else Matters|Metallica|1991
Smells Like Teen Spirit|Nirvana|1991
Come as You Are|Nirvana|1991
Losing My Religion|R.E.M.|1991
Zombie|The Cranberries|1994
Linger|The Cranberries|1993
Wonderwall|Oasis|1995
Wind of Change|Scorpions|1990
Under the Bridge|Red Hot Chili Peppers|1991
Californication|Red Hot Chili Peppers|1999
Creep|Radiohead|1992
Torn|Natalie Imbruglia|1997
Iris|Goo Goo Dolls|1998
...Baby One More Time|Britney Spears|1998
I Want It That Way|Backstreet Boys|1999
Wannabe|Spice Girls|1996
Believe|Cher|1998
The Rhythm of the Night|Corona|1993
What Is Love|Haddaway|1993
Barbie Girl|Aqua|1997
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
Whenever, Wherever|Shakira|2001
Hips Don't Lie|Shakira|2005
Crazy in Love|Beyoncé|2003
Halo|Beyoncé|2008
Umbrella|Rihanna|2007
Toxic|Britney Spears|2003
Poker Face|Lady Gaga|2008
Bad Romance|Lady Gaga|2009
I Gotta Feeling|Black Eyed Peas|2009
Viva Forever|Spice Girls|1997
How You Remind Me|Nickelback|2001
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
Get Lucky|Daft Punk|2013
Radioactive|Imagine Dragons|2012
Believer|Imagine Dragons|2017
Shape of You|Ed Sheeran|2017
Perfect|Ed Sheeran|2017
Despacito|Luis Fonsi|2017
Shallow|Lady Gaga|2018
Blinding Lights|The Weeknd|2019
Levitating|Dua Lipa|2020
Flowers|Miley Cyrus|2023
As It Was|Harry Styles|2022
Watermelon Sugar|Harry Styles|2019
Bad Guy|Billie Eilish|2019
`));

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
    cats: { sertanejo: 'Sertanejo', popbr: 'Pop e rock nacional', samba: 'Samba, pagode e axé', mpb: 'MPB', inter: 'Rock e pop internacional' },
    decadas: { 70: 'Até os anos 70', 80: 'Anos 80', 90: 'Anos 90', 2000: 'Anos 2000', 2010: '2010 em diante' },
    decada: (ano) => ano < 1980 ? '70' : ano < 1990 ? '80' : ano < 2000 ? '90' : ano < 2010 ? '2000' : '2010',
  };
})(typeof window !== 'undefined' ? window : globalThis);
