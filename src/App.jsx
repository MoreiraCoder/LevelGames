import { useState } from "react";

const jogos = [
  {
    id: 1,
    nome: "EA Sports FC 24",
    estudio: "EA",
    preco: 119.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/2195250/library_600x900.jpg",
  },
  {
    id: 2,
    nome: "Need for Speed Unbound",
    estudio: "EA",
    preco: 99.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1846380/library_600x900.jpg",
  },
  {
    id: 3,
    nome: "Battlefield 2042",
    estudio: "EA",
    preco: 149.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1517290/library_600x900.jpg",
  },
  {
    id: 4,
    nome: "Star Wars Jedi: Survivor",
    estudio: "EA",
    preco: 199.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1774580/library_600x900.jpg",
  },
  {
    id: 5,
    nome: "Dead Space Remake",
    estudio: "EA",
    preco: 199.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1693980/library_600x900.jpg",
  },
  {
    id: 6,
    nome: "It Takes Two",
    estudio: "EA",
    preco: 99.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1426210/library_600x900.jpg",
  },
  {
    id: 7,
    nome: "The Sims 4",
    estudio: "EA",
    preco: 0,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1222670/library_600x900.jpg",
  },
  {
    id: 8,
    nome: "Apex Legends",
    estudio: "EA",
    preco: 0,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1172470/library_600x900.jpg",
  },
  {
    id: 9,
    nome: "Assassin's Creed Mirage",
    estudio: "Ubisoft",
    preco: 149.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/3035570/library_600x900.jpg",
  },
  {
    id: 10,
    nome: "Far Cry 6",
    estudio: "Ubisoft",
    preco: 119.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/2369390/library_600x900.jpg",
  },
  {
    id: 11,
    nome: "Rainbow Six Siege",
    estudio: "Ubisoft",
    preco: 59.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/359550/library_600x900.jpg",
  },
  {
    id: 12,
    nome: "The Crew Motorfest",
    estudio: "Ubisoft",
    preco: 199.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/2698940/library_600x900.jpg",
  },
  {
    id: 13,
    nome: "Avatar: Frontiers of Pandora",
    estudio: "Ubisoft",
    preco: 249.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/2840770/library_600x900.jpg",
  },
  {
    id: 14,
    nome: "Watch Dogs: Legion",
    estudio: "Ubisoft",
    preco: 119.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/2239550/library_600x900.jpg",
  },
  {
    id: 15,
    nome: "Grand Theft Auto V",
    estudio: "Rockstar Games",
    preco: 99.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/271590/library_600x900.jpg",
  },
  {
    id: 16,
    nome: "Red Dead Redemption 2",
    estudio: "Rockstar Games",
    preco: 149.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1174180/library_600x900.jpg",
  },
  {
    id: 17,
    nome: "GTA: The Trilogy",
    estudio: "Rockstar Games",
    preco: 199.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1546970/library_600x900.jpg",
  },
  {
    id: 18,
    nome: "Max Payne 3",
    estudio: "Rockstar Games",
    preco: 59.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/204100/library_600x900.jpg",
  },
  {
    id: 19,
    nome: "Resident Evil 4 Remake",
    estudio: "Capcom",
    preco: 199.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/2050650/library_600x900.jpg",
  },
  {
    id: 20,
    nome: "Street Fighter 6",
    estudio: "Capcom",
    preco: 199.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1364780/library_600x900.jpg",
  },
  {
    id: 21,
    nome: "Monster Hunter: World",
    estudio: "Capcom",
    preco: 99.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/582010/library_600x900.jpg",
  },
  {
    id: 22,
    nome: "Devil May Cry 5",
    estudio: "Capcom",
    preco: 99.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/601150/library_600x900.jpg",
  },
  {
    id: 23,
    nome: "God of War Ragnarök",
    estudio: "PlayStation Studios",
    preco: 249.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/2322010/library_600x900.jpg",
  },
  {
    id: 24,
    nome: "Marvel's Spider-Man Remastered",
    estudio: "PlayStation Studios",
    preco: 199.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1817070/library_600x900.jpg",
  },
  {
    id: 25,
    nome: "The Last of Us Part I",
    estudio: "PlayStation Studios",
    preco: 249.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1888930/library_600x900.jpg",
  },
  {
    id: 26,
    nome: "Helldivers 2",
    estudio: "PlayStation Studios",
    preco: 199.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/553850/library_600x900.jpg",
  },
  {
    id: 27,
    nome: "Starfield",
    estudio: "Xbox / Bethesda",
    preco: 299.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1716740/library_600x900.jpg",
  },
  {
    id: 28,
    nome: "Forza Horizon 5",
    estudio: "Xbox / Bethesda",
    preco: 249.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1551360/library_600x900.jpg",
  },
  {
    id: 29,
    nome: "Halo Infinite",
    estudio: "Xbox / Bethesda",
    preco: 0,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1240440/library_600x900.jpg",
  },
  {
    id: 30,
    nome: "Sea of Thieves",
    estudio: "Xbox / Bethesda",
    preco: 99.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1172620/library_600x900.jpg",
  },
  {
    id: 31,
    nome: "Elden Ring",
    estudio: "Bandai Namco",
    preco: 229.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/library_600x900.jpg",
  },
  {
    id: 32,
    nome: "Tekken 8",
    estudio: "Bandai Namco",
    preco: 249.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1778820/library_600x900.jpg",
  },
  {
    id: 33,
    nome: "Armored Core VI",
    estudio: "Bandai Namco",
    preco: 249.9,
    capa: "https://cdn.akamai.steamstatic.com/steam/apps/1888160/library_600x900.jpg",
  },
  {
    id: 34,
    nome: "Steam Gift Card R$ 50",
    estudio: "Gift Cards",
    preco: 50,
    capa: "",
  },
  {
    id: 35,
    nome: "PlayStation Store Card R$ 100",
    estudio: "Gift Cards",
    preco: 100,
    capa: "",
  },
  {
    id: 36,
    nome: "Xbox Game Pass Ultimate",
    estudio: "Gift Cards",
    preco: 49.9,
    capa: "",
  },
  {
    id: 37,
    nome: "Roblox Gift Card",
    estudio: "Gift Cards",
    preco: 30,
    capa: "",
  },
];

const estudios = ["Todos", ...new Set(jogos.map((j) => j.estudio))];

function formatarPreco(preco) {
  if (preco === 0) return "Grátis";
  return "R$ " + preco.toFixed(2).replace(".", ",");
}

export default function App() {
  const [busca, setBusca] = useState("");
  const [estudioAtivo, setEstudioAtivo] = useState("Todos");
  const [carrinho, setCarrinho] = useState([]);

  function adicionarAoCarrinho(jogo) {
    setCarrinho([...carrinho, jogo]);
  }

  function removerDoCarrinho(indice) {
    setCarrinho(carrinho.filter((_, i) => i !== indice));
  }

  const totalCarrinho = carrinho.reduce((soma, jogo) => soma + jogo.preco, 0);

  const jogosFiltrados = jogos.filter((jogo) => {
    const combinaBusca = jogo.nome.toLowerCase().includes(busca.toLowerCase());
    const combinaEstudio =
      estudioAtivo === "Todos" || jogo.estudio === estudioAtivo;
    return combinaBusca && combinaEstudio;
  });

  const destaque = jogos.find((j) => j.nome === "Elden Ring");

  return (
    <div className="min-h-screen bg-[#171a21] text-zinc-200">
      <header className="sticky top-0 z-50 bg-[#171a21]/95 backdrop-blur border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center gap-6">
          <a
            href="#"
            className="flex items-center gap-2 font-bold text-lg text-white"
          >
            <span className="font-bold text-lg text-white">
              Level<span className="text-violet-400">Games</span>
            </span>
          </a>
          <nav className="hidden xl:flex gap-5 text-sm font-semibold uppercase">
            <a href="#catalogo" className="hover:text-white">
              Catálogo
            </a>
            <a href="#faq" className="hover:text-white">
              Dúvidas
            </a>
          </nav>
          <button className="ml-auto px-4 py-2 rounded bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold">
            Carrinho ({carrinho.length})
          </button>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#1b2838] via-[#232d4a] to-[#171a21]">
        <div className="max-w-[1400px] mx-auto px-6 py-14 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-violet-300">
              Destaque da loja
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-3">
              Sua biblioteca, sem complicação.
            </h1>
            <p className="text-zinc-300 mt-4 max-w-md">
              Catálogo com os maiores estúdios, capas oficiais e envio
              instantâneo da chave após a compra.
            </p>
            <a
              href="#catalogo"
              className="inline-block mt-6 px-6 py-3 rounded bg-violet-600 hover:bg-violet-500 text-white font-bold"
            >
              Ver catálogo completo
            </a>
            <p className="text-xs text-zinc-400 mt-4">
              {jogos.length} itens · EA, Ubisoft, Rockstar, Capcom e mais
            </p>
          </div>
          <div className="hidden md:flex justify-end">
            <img
              src={destaque.capa}
              alt={`Capa de ${destaque.nome}`}
              className="w-56 aspect-[3/4] object-cover rounded shadow-2xl rotate-2"
            />
          </div>
        </div>
      </section>

      <main id="catalogo" className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
          <h2 className="text-2xl font-bold text-white">
            Catálogo completo{" "}
            <span className="text-zinc-400 text-base">
              ({jogosFiltrados.length} itens)
            </span>
          </h2>
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar jogo..."
            className="md:ml-auto w-full md:w-[420px] px-4 py-2.5 rounded bg-[#1b2838] border border-white/10 text-white outline-none focus:border-violet-400"
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {estudios.map((estudio) => (
            <button
              key={estudio}
              onClick={() => setEstudioAtivo(estudio)}
              className={`px-3 py-1.5 rounded text-xs font-bold uppercase border transition-colors ${estudioAtivo === estudio ? "bg-violet-600 border-violet-500 text-white" : "bg-[#1b2838] border-white/10 text-zinc-300 hover:text-white"}`}
            >
              {estudio}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {jogosFiltrados.map((jogo) => (
            <article
              key={jogo.id}
              className="group bg-[#1b2838] rounded overflow-hidden hover:ring-1 hover:ring-violet-400/60 transition"
            >
              {jogo.capa ? (
                <img
                  src={jogo.capa}
                  alt={`Capa de ${jogo.nome}`}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover group-hover:scale-[1.03] transition-transform"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div className="aspect-[3/4] bg-gradient-to-b from-violet-800/70 to-[#1b2838] flex items-center justify-center p-4 text-center font-bold text-white">
                  {jogo.nome}
                </div>
              )}
              <div className="p-3">
                <p className="text-sm font-semibold text-white leading-snug">
                  {jogo.nome}
                </p>
                <p className="text-xs text-zinc-400 mt-0.5">{jogo.estudio}</p>
                <p className="text-sm font-bold text-violet-300 mt-2">
                  {formatarPreco(jogo.preco)}
                </p>
                <button
                  onClick={() => adicionarAoCarrinho(jogo)}
                  className="mt-3 w-full py-2 rounded bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold"
                >
                  Adicionar
                </button>
              </div>
            </article>
          ))}
        </div>

        {jogosFiltrados.length === 0 && (
          <p className="text-zinc-400 mt-6">
            Nenhum jogo encontrado. Tenta outro nome ou limpa o filtro.
          </p>
        )}

        {carrinho.length > 0 && (
          <div className="mt-10 p-6 rounded bg-[#1b2838] border border-white/10">
            <h3 className="font-bold text-white mb-3">Seu carrinho</h3>
            {carrinho.map((jogo, indice) => (
              <p
                key={indice}
                className="text-sm text-zinc-300 flex items-center justify-between py-1 gap-3"
              >
                <span>{jogo.nome}</span>
                <span className="flex items-center gap-3">
                  {formatarPreco(jogo.preco)}
                  <button
                    onClick={() => removerDoCarrinho(indice)}
                    className="text-zinc-400 hover:text-white"
                    aria-label={`Remover ${jogo.nome}`}
                  >
                    ✕
                  </button>
                </span>
              </p>
            ))}
            <p className="font-bold text-white flex justify-between border-t border-white/10 mt-3 pt-3">
              <span>Total</span>
              <span className="text-violet-300">
                {formatarPreco(totalCarrinho)}
              </span>
            </p>
          </div>
        )}
      </main>

      <footer id="faq" className="border-t border-white/10 bg-[#12151c]">
        <div className="max-w-[1400px] mx-auto px-6 py-10 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="font-bold text-white">LevelGames</p>
            <p className="text-zinc-400 mt-2">
              Loja conceito de jogos digitais. Projeto de portfólio, sem vendas
              reais.
            </p>
          </div>
          <div>
            <p className="font-bold text-white">Como funciona</p>
            <p className="text-zinc-400 mt-2">
              Escolha o jogo, finalize a compra simulada e receba a chave na
              tela.
            </p>
          </div>
          <div>
            <p className="font-bold text-white">Suporte</p>
            <p className="text-zinc-400 mt-2">
              Dúvidas frequentes e atendimento em breve.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
