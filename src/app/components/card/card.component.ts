import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent implements OnInit {

  @Input()
  gameTitle: string = "Play it Now!"
  @Input()
  gameCover: string = ""
  @Input()
  gameLabel: string = ""
  @Input()
  gameType: string = "XPTO | PS4"
  @Input()
  gamePrice: string = "R$ 399,90"
  @Input()
  gameLink: string = ''   // opcional: se preencher, sobrescreve o link automático

  // ID de cada jogo na PS Store (chave = título sem ™ e ®, em minúsculas)
  private readonly conceptIds: { [title: string]: string } = {
    'battlefield 1': '221824',
    'hollow knight: silksong': '10005908',
    'battlefield 5': '227326',
    'god of war ragnarök': '10001850',
    "marvel's spider-man 2": '10002456',
    'the last of us part i': '10002694',
    'horizon forbidden west': '10000886',
    'ghost of tsushima': '235227',
    'elden ring': '10000333',
    'gran turismo 7': '10000956',
    'resident evil 4': '10004473',
    'battlefield 4': '200449',
    'call of duty: modern warfare ii': '10010971',
    'battlefield hardline': '200450',
  }

  constructor() { }

  ngOnInit(): void {
  }

  private normalize(title: string): string {
    return title.replace(/[™®]/g, '').replace(/[’]/g, "'").toLowerCase().trim()
  }

  get storeLink(): string {
    if (this.gameLink) return this.gameLink

    const name = this.normalize(this.gameTitle)
    const id = this.conceptIds[name]

    // jogo conhecido: abre direto a página dele na PS Store
    if (id) return `https://store.playstation.com/concept/${id}`

    // jogo que não está no mapa: abre a busca
    return `https://store.playstation.com/pt-br/search/${encodeURIComponent(name)}`
  }
}