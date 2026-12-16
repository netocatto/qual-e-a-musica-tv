# Qual é a música?

Jogo de adivinhar música para a família: a TV toca, os celulares respondem.

- **TV:** abra https://netocatto.github.io/qual-e-a-musica-tv/tv.html e clique em "Abrir a sala"
- **Celulares:** leem o QR code da TV

Arquivos:

- `musicas.js`: o acervo. Uma música por linha (`Título|Artista|Ano`). Depois de mexer, abra `confere.html` para ver se o Deezer encontra tudo.
- `jogo.js`: regras. `tv.js` e `celular.js`: telas. `base.js`: comparação de nomes, Deezer e Firebase.
- Usa o mesmo projeto Firebase do Desenha Aí e do Truco (`firebase-config.js`), na mesma estrutura `salas/CODIGO`.
- Para testar vários jogadores no mesmo computador, abra cada aba com `?aba=1`.

As músicas são prévias de 30 segundos do Deezer. Uso particular, sem fins comerciais.
