export const SITE = {
  name: "MCAR Veículos",
  phoneDisplay: "(85) 3232-4632",
  phoneHref: "tel:+558532324632",
  mobileDisplay: "(85) 98732-1357",
  mobileHref: "tel:+5585987321357",
  whatsappNumber: "558532324632",
  email: "mcarveiculos2015@gmail.com",
  instagramHandle: "@mcarveiculos",
  instagramUrl: "https://www.instagram.com/mcarveiculos/",
  facebookUrl: "https://www.facebook.com/mcarveiculos3/",
  addressLine: "Av. Américo Barreira, 5626",
  addressRegion: "Demócrito Rocha, Fortaleza - CE",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=MCAR+Ve%C3%ADculos+Av.+Am%C3%A9rico+Barreira+5626+Fortaleza",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Av.+Am%C3%A9rico+Barreira,+5626+-+Dem%C3%B3crito+Rocha,+Fortaleza+-+CE&output=embed",
  hours: [
    { days: "Segunda a sexta", time: "8h às 17h" },
    { days: "Sábado", time: "8h às 14h" },
  ],
  marketplaces: [
    { name: "OLX", url: "https://www.olx.com.br/perfil/mcar-veiculos-3db64f60" },
    { name: "Mobiauto", url: "https://www.mobiauto.com.br/comprar/estoque/m-car-veiculos-23370" },
    { name: "iCarros", url: "https://www.icarros.com.br/ache/estoque.jsp?id=2628223" },
  ],
} as const

export const DEFAULT_WHATSAPP_MESSAGE = "Olá! Vim pelo site e gostaria de mais informações sobre os veículos disponíveis."

export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}
