    const numeroWhatsapp = "5511999999999"; 

    const studiosData = [
      {
        id: "ea",
        nome: "EA (Electronic Arts)",
        cor: "#ff007f",
        jogos: [
          { id: 1001, nome: "EA SPORTS FC 24", preco: 89.90, precoAntigo: 359.00, desconto: "-75%", genero: "Esporte / Futebol", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2195250/library_600x900.jpg" },
          { id: 1002, nome: "Need for Speed Unbound", preco: 59.80, precoAntigo: 299.00, desconto: "-80%", genero: "Corrida / Arcade", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1846380/library_600x900.jpg" },
          { id: 1003, nome: "Battlefield 2042", preco: 39.90, precoAntigo: 249.00, desconto: "-84%", genero: "FPS / Tiro Online", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1517290/library_600x900.jpg" },
          { id: 1004, nome: "Star Wars Jedi: Survivor", preco: 149.50, precoAntigo: 299.00, desconto: "-50%", genero: "Ação / Aventura", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1774580/library_600x900.jpg" },
          { id: 1005, nome: "Dead Space Remake", preco: 124.50, precoAntigo: 249.00, desconto: "-50%", genero: "Survival Horror", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1693980/library_600x900.jpg" },
          { id: 1006, nome: "It Takes Two", preco: 49.75, precoAntigo: 199.00, desconto: "-75%", genero: "Co-op / Aventura", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1426210/library_600x900.jpg" },
          { id: 1007, nome: "The Sims 4 Expansion Bundle", preco: 79.90, precoAntigo: 159.00, desconto: "-50%", genero: "Simulação", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1222670/library_600x900.jpg" },
          { id: 1008, nome: "Apex Legends - Champions Pack", preco: 39.90, precoAntigo: 119.00, desconto: "-66%", genero: "Battle Royale", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1172470/library_600x900.jpg" }
        ]
      },
      {
        id: "ubisoft",
        nome: "Ubisoft",
        cor: "#00f5d4",
        jogos: [
          { id: 2001, nome: "Assassin's Creed Mirage", preco: 119.90, precoAntigo: 239.90, desconto: "-50%", genero: "Ação / Furtividade", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3005800/library_600x900.jpg" },
          { id: 2002, nome: "Far Cry 6", preco: 59.90, precoAntigo: 249.90, desconto: "-76%", genero: "FPS / Mundo Aberto", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2369390/library_600x900.jpg" },
          { id: 2003, nome: "Tom Clancy's Rainbow Six Siege", preco: 29.90, precoAntigo: 79.90, desconto: "-62%", genero: "Tático / Tiro", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/359550/library_600x900.jpg" },
          { id: 2004, nome: "The Crew Motorfest", preco: 149.90, precoAntigo: 299.90, desconto: "-50%", genero: "Corrida", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2698490/library_600x900.jpg" },
          { id: 2005, nome: "Avatar: Frontiers of Pandora", preco: 174.90, precoAntigo: 349.90, desconto: "-50%", genero: "Ação / Aventura", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2840770/library_600x900.jpg" },
          { id: 2006, nome: "Watch Dogs: Legion", preco: 49.90, precoAntigo: 249.90, desconto: "-80%", genero: "Ação / Hacker", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2239550/library_600x900.jpg" }
        ]
      },
      {
        id: "rockstar",
        nome: "Rockstar Games",
        cor: "#ffd60a",
        jogos: [
          { id: 3001, nome: "Grand Theft Auto V: Premium Edition", preco: 89.90, precoAntigo: 149.90, desconto: "-40%", genero: "Mundo Aberto", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/library_600x900.jpg" },
          { id: 3002, nome: "Red Dead Redemption II", preco: 119.90, precoAntigo: 299.90, desconto: "-60%", genero: "Mundo Aberto / Épico", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/library_600x900.jpg" },
          { id: 3003, nome: "GTA The Trilogy - Definitive Edition", preco: 149.90, precoAntigo: 299.90, desconto: "-50%", genero: "Ação / Nostalgia", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1546970/library_600x900.jpg" },
          { id: 3004, nome: "Max Payne 3 Complete Edition", preco: 29.90, precoAntigo: 99.00, desconto: "-70%", genero: "Tiro em 3ª Pessoa", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/204100/library_600x900.jpg" }
        ]
      },
      {
        id: "capcom",
        nome: "Capcom",
        cor: "#3a86ff",
        jogos: [
          { id: 4001, nome: "Resident Evil 4 Remake", preco: 129.90, precoAntigo: 249.00, desconto: "-48%", genero: "Survival Horror", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/library_600x900.jpg" },
          { id: 4002, nome: "Street Fighter 6", preco: 164.90, precoAntigo: 249.00, desconto: "-34%", genero: "Luta", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1364780/library_600x900.jpg" },
          { id: 4003, nome: "Monster Hunter World: Iceborne", preco: 69.90, precoAntigo: 139.90, desconto: "-50%", genero: "Ação / RPG", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/582010/library_600x900.jpg" },
          { id: 4004, nome: "Devil May Cry 5 Special Edition", preco: 49.90, precoAntigo: 129.90, desconto: "-61%", genero: "Hack and Slash", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/601150/library_600x900.jpg" }
        ]
      },
      {
        id: "sony",
        nome: "PlayStation Studios (PC)",
        cor: "#0077b6",
        jogos: [
          { id: 5001, nome: "God of War Ragnarök", preco: 199.90, precoAntigo: 249.90, desconto: "-20%", genero: "Ação / Aventura", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2322010/library_600x900.jpg" },
          { id: 5002, nome: "Marvel's Spider-Man Remastered", preco: 149.90, precoAntigo: 249.90, desconto: "-40%", genero: "Ação / Heróis", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1817070/library_600x900.jpg" },
          { id: 5003, nome: "The Last of Us Part I", preco: 167.40, precoAntigo: 249.90, desconto: "-33%", genero: "Sobrevivência", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1888930/library_600x900.jpg" },
          { id: 5004, nome: "Helldivers 2", preco: 199.50, precoAntigo: 199.50, desconto: null, genero: "Tiro Co-op", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/553850/library_600x900.jpg" }
        ]
      },
      {
        id: "xbox",
        nome: "Xbox Games Studios & Bethesda",
        cor: "#38b000",
        jogos: [
          { id: 6001, nome: "Starfield", preco: 179.90, precoAntigo: 299.00, desconto: "-40%", genero: "RPG Sci-Fi", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1716740/library_600x900.jpg" },
          { id: 6002, nome: "Forza Horizon 5", preco: 124.50, precoAntigo: 249.00, desconto: "-50%", genero: "Corrida / Velocidade", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/library_600x900.jpg" },
          { id: 6003, nome: "Halo Infinite", preco: 99.60, precoAntigo: 249.00, desconto: "-60%", genero: "FPS / Sci-Fi", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1240440/library_600x900.jpg" },
          { id: 6004, nome: "Sea of Thieves 2024", preco: 44.90, precoAntigo: 89.90, desconto: "-50%", genero: "Aventura Pirate", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1172620/library_600x900.jpg" }
        ]
      },
      {
        id: "bandai",
        nome: "Bandai Namco & FromSoftware",
        cor: "#ffb703",
        jogos: [
          { id: 7001, nome: "Elden Ring: Shadow of the Erdtree Edition", preco: 229.90, precoAntigo: 299.90, desconto: "-23%", genero: "Soulslike / RPG", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900.jpg" },
          { id: 7002, nome: "TEKKEN 8", preco: 180.00, precoAntigo: 269.90, desconto: "-33%", genero: "Luta", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1778820/library_600x900.jpg" },
          { id: 7003, nome: "Armored Core VI: Fires of Rubicon", preco: 153.90, precoAntigo: 257.90, desconto: "-40%", genero: "Mecha / Ação", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1888160/library_600x900.jpg" }
        ]
      },
      {
        id: "giftcard",
        nome: "Gift Cards & Créditos de Loja",
        cor: "#ff007f",
        jogos: [
          { id: 8001, nome: "Steam Gift Card R$ 50", preco: 50.00, precoAntigo: null, desconto: null, genero: "Crédito Digital", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/753/library_600x900.jpg" },
          { id: 8002, nome: "PlayStation Store Card R$ 100", preco: 100.00, precoAntigo: null, desconto: null, genero: "Crédito PSN", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1817070/library_600x900.jpg" },
          { id: 8003, nome: "Xbox Game Pass Ultimate - 1 Mês", preco: 49.99, precoAntigo: 59.99, desconto: "-16%", genero: "Assinatura", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1240440/library_600x900.jpg" },
          { id: 8004, nome: "Roblox 800 Robux", preco: 40.00, precoAntigo: null, desconto: null, genero: "Moeda Virtual", img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/library_600x900.jpg" }
        ]
      }
    ];

    let carrinho = [];
    let filtroStudio = 'todos';
    let filtroPreco = 'todos';
    let descontoPorcentagem = 0;
    let somMuted = true;

    function tocarSom(tipo) {
      if (somMuted) return;
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (tipo === 'click') {
          osc.frequency.setValueAtTime(450, ctx.currentTime);
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          osc.start();
          osc.stop(ctx.currentTime + 0.05);
        } else if (tipo === 'add') {
          osc.frequency.setValueAtTime(500, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + 0.12);
          gain.gain.setValueAtTime(0.1, ctx.currentTime);
          osc.start();
          osc.stop(ctx.currentTime + 0.12);
        } else if (tipo === 'remove') {
          osc.frequency.setValueAtTime(800, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.1);
          gain.gain.setValueAtTime(0.1, ctx.currentTime);
          osc.start();
          osc.stop(ctx.currentTime + 0.1);
        }
      } catch (e) {}
    }

    function alternarSom() {
      somMuted = !somMuted;
      const icon = document.getElementById('sound-icon');
      icon.className = somMuted ? "fa-solid fa-volume-xmark" : "fa-solid fa-volume-high text-[#00f5d4]";
      if (!somMuted) tocarSom('click');
    }

    function alternarAltoContraste() {
      document.getElementById('corpo-site').classList.toggle('alto-contraste');
      tocarSom('click');
    }

    function alternarFonte() {
      document.getElementById('corpo-site').classList.toggle('fonte-grande');
      tocarSom('click');
    }

    function renderizarFiltrosEstudios() {
      const container = document.getElementById('studio-filters');
      let html = `<button class="studio-btn active bg-[#ff007f] text-white border border-[#ff007f] px-3 py-1 font-bold text-xs uppercase" onclick="setStudio('todos', this)">Todos os Estúdios</button>`;

      studiosData.forEach(st => {
        html += `<button class="studio-btn bg-[#10002b] text-white border border-[#7b2cbf] hover:border-[#00f5d4] px-3 py-1 font-bold text-xs uppercase" onclick="setStudio('${st.id}', this)">${st.nome}</button>`;
      });

      container.innerHTML = html;
    }

    function renderizarLoja() {
      const container = document.getElementById('catalog-container');
      const busca = document.getElementById('search-input').value.toLowerCase();
      let htmlFinal = '';
      let totalExibidos = 0;

      studiosData.forEach(studio => {
        if (filtroStudio !== 'todos' && studio.id !== filtroStudio) return;

        const jogosFiltrados = studio.jogos.filter(j => {
          const mBusca = j.nome.toLowerCase().includes(busca) || j.genero.toLowerCase().includes(busca);
          let mPreco = true;
          if (filtroPreco === 'ate50') mPreco = j.preco <= 50;
          else if (filtroPreco === '50a150') mPreco = j.preco > 50 && j.preco <= 150;
          else if (filtroPreco === '150mais') mPreco = j.preco > 150;

          return mBusca && mPreco;
        });

        if (jogosFiltrados.length === 0) return;
        totalExibidos += jogosFiltrados.length;

        htmlFinal += `
          <div>
            <h3 class="text-lg font-bold text-white flex items-center gap-2 uppercase tracking-wide border-b-2 border-[#7b2cbf] pb-2 mb-4">
              <span class="w-3 h-3 rounded-full inline-block" style="background:${studio.cor}"></span>
              ${studio.nome}
            </h3>

            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              ${jogosFiltrados.map(jogo => `
                <div class="bg-[#10002b] border-2 border-[#3c096c] hover:border-[#00f5d4] transition-all duration-300 group flex flex-col justify-between shadow-[0_4px_12px_rgba(0,0,0,0.5)] hover:shadow-[0_0_15px_#00f5d4] cursor-pointer rounded overflow-hidden">
                  
                  <!-- Ajuste da proporção da imagem para exibir a capa completa (object-fit contain ou aspect-ratio) -->
                  <div class="relative aspect-[2/3] w-full bg-black flex items-center justify-center overflow-hidden" onclick="adicionarAoCarrinho(${jogo.id})" tabindex="0" role="button" aria-label="Adicionar ${jogo.nome} ao carrinho" onkeypress="if(event.key==='Enter') adicionarAoCarrinho(${jogo.id})">
                    <img src="${jogo.img}" alt="${jogo.nome}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
                    <div class="absolute inset-0 bg-gradient-to-t from-[#10002b] via-transparent to-transparent opacity-30 pointer-events-none"></div>
                  </div>

                  <div class="p-3 flex-1 flex flex-col justify-between bg-[#10002b]">
                    <div onclick="adicionarAoCarrinho(${jogo.id})">
                      <h4 class="text-xs font-bold text-white group-hover:text-[#00f5d4] line-clamp-1">${jogo.nome}</h4>
                      <span class="text-[10px] text-[#e0aaff] block mb-2">${jogo.genero}</span>
                    </div>

                    <div class="flex items-center justify-between bg-[#080014] p-2 border border-[#3c096c] mt-2 rounded">
                      <button onclick="adicionarAoCarrinho(${jogo.id})" title="Adicionar ao Carrinho" class="text-xs text-[#00f5d4] hover:text-[#ff007f] p-1">
                        <i class="fa-solid fa-cart-plus"></i>
                      </button>

                      <div class="flex items-center gap-2">
                        ${jogo.desconto ? `<span class="bg-[#a3e635] text-[#0b001a] font-black text-[10px] px-1 py-0.5 rounded">${jogo.desconto}</span>` : ''}
                        <div class="text-right">
                          ${jogo.precoAntigo ? `<span class="text-[9px] text-gray-400 line-through block leading-none">R$ ${jogo.precoAntigo.toFixed(2).replace('.', ',')}</span>` : ''}
                          <span class="text-xs font-bold text-white group-hover:text-[#00f5d4]">R$ ${jogo.preco.toFixed(2).replace('.', ',')}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              `).join('')}
            </div>
          </div>
        `;
      });

      document.getElementById('total-jogos-count').innerText = totalExibidos;
      container.innerHTML = htmlFinal || `<div class="text-center py-12 text-[#e0aaff] font-bold border-2 border-dashed border-[#7b2cbf] p-6 rounded">Nenhum título localizado com os filtros atuais.</div>`;
    }

    function setStudio(st, btn) {
      filtroStudio = st;
      document.querySelectorAll('.studio-btn').forEach(b => {
        b.classList.remove('active', 'bg-[#ff007f]');
        b.classList.add('bg-[#10002b]');
      });
      if (btn) btn.classList.add('active', 'bg-[#ff007f]');
      tocarSom('click');
      renderizarLoja();
    }

    function setPreco(faixa, btn) {
      filtroPreco = faixa;
      document.querySelectorAll('.price-btn').forEach(b => {
        b.classList.remove('active', 'bg-[#00f5d4]', 'text-[#0b001a]');
        b.classList.add('bg-[#10002b]', 'text-[#00f5d4]');
      });
      btn.classList.add('active', 'bg-[#00f5d4]', 'text-[#0b001a]');
      tocarSom('click');
      renderizarLoja();
    }

    function encontrarJogo(id) {
      for (let st of studiosData) {
        let j = st.jogos.find(x => x.id === id);
        if (j) return j;
      }
      return null;
    }

    function adicionarAoCarrinho(id) {
      const item = encontrarJogo(id);
      if (item) {
        carrinho.push(item);
        tocarSom('add');
        atualizarCarrinho();
      }
    }

    function removerDoCarrinho(index) {
      carrinho.splice(index, 1);
      tocarSom('remove');
      atualizarCarrinho();
    }

    function atualizarCarrinho() {
      document.getElementById('cart-count').innerText = carrinho.length;
      const list = document.getElementById('cart-items');
      
      if (carrinho.length === 0) {
        list.innerHTML = `<p class="text-[#e0aaff] text-xs py-4 text-center">Seu carrinho está vazio.</p>`;
      } else {
        list.innerHTML = carrinho.map((item, index) => `
          <div class="flex justify-between items-center bg-[#0b001a] p-2 text-xs border border-[#7b2cbf] rounded">
            <span class="text-white font-bold truncate max-w-[220px]">${item.nome}</span>
            <div class="flex items-center gap-3">
              <span class="text-[#00f5d4] font-bold">R$ ${item.preco.toFixed(2).replace('.', ',')}</span>
              <button onclick="removerDoCarrinho(${index})" class="text-[#ff007f] hover:text-white" title="Remover item">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
        `).join('');
      }

      let subtotal = carrinho.reduce((sum, item) => sum + item.preco, 0);
      let total = subtotal * (1 - descontoPorcentagem);
      document.getElementById('cart-total').innerText = total.toFixed(2).replace('.', ',');
    }

    function aplicarCupom() {
      const code = document.getElementById('cupom-input').value.trim().toUpperCase();
      const msg = document.getElementById('cupom-msg');
      msg.classList.remove('hidden');

      if (code === 'LEVELUP10') {
        descontoPorcentagem = 0.10;
        msg.className = "text-xs mt-1 text-[#00f5d4] font-bold";
        msg.innerText = "Desconto de 10% aplicado com sucesso!";
        tocarSom('add');
      } else {
        descontoPorcentagem = 0;
        msg.className = "text-xs mt-1 text-[#ff007f] font-bold";
        msg.innerText = "Cupom inválido!";
        tocarSom('click');
      }
      atualizarCarrinho();
    }

    function abrirCarrinho() {
      tocarSom('click');
      document.getElementById('cart-modal').classList.remove('hidden');
      document.getElementById('cart-modal').classList.add('flex');
    }

    function fecharCarrinho() {
      tocarSom('click');
      document.getElementById('cart-modal').classList.add('hidden');
      document.getElementById('cart-modal').classList.remove('flex');
    }

    function fecharCarrinhoPorFora(e) {
      if (e.target.id === 'cart-modal') fecharCarrinho();
    }

    function finalizarCompraSimulada() {
      if (carrinho.length === 0) return alert('Seu carrinho está vazio!');
      alert('Compra concluída com sucesso! Todas as chaves ativáveis dos jogos foram liberadas.');
      carrinho = [];
      descontoPorcentagem = 0;
      document.getElementById('cupom-input').value = '';
      document.getElementById('cupom-msg').classList.add('hidden');
      atualizarCarrinho();
      fecharCarrinho();
    }

    function toggleChatbot() {
      tocarSom('click');
      const widget = document.getElementById('chat-widget');
      widget.classList.toggle('hidden');
      widget.classList.toggle('flex');
    }

    function enviarMensagemInput() {
      const input = document.getElementById('chat-input');
      const val = input.value.trim();
      if (!val) return;

      const container = document.getElementById('chat-messages');
      container.innerHTML += `<div class="bg-[#25D366] text-[#0b001a] p-2.5 rounded-l-lg max-w-[85%] ml-auto font-bold">${val}</div>`;
      input.value = "";

      setTimeout(() => {
        container.innerHTML += `<div class="bg-[#10002b] border border-[#7b2cbf] text-white p-2.5 rounded-r-lg max-w-[85%]">Redirecionando atendimento para nosso canal do WhatsApp...</div>`;
        container.scrollTop = container.scrollHeight;
        window.open(`https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent("Olá! " + val)}`, '_blank');
      }, 600);

      container.scrollTop = container.scrollHeight;
    }

    function toggleMenuMobile() {
      tocarSom('click');
      document.getElementById('mobile-menu').classList.toggle('hidden');
    }

    function toggleFaq(id) {
      tocarSom('click');
      document.getElementById(id).classList.toggle('hidden');
    }

    window.onload = () => {
      renderizarFiltrosEstudios();
      renderizarLoja();
    };