import './calma.js';
import { semMovimento, entra } from './viva.js';
// As portas correm só com movimento ligado; sem ele a parede já nasce aberta.
if (!semMovimento) document.documentElement.classList.add('abre');
entra('.v-linha', '0px 0px -22% 0px');
const topo = document.querySelector('.topo'), cheio = () => topo.classList.toggle('cheio', scrollY > innerWidth * .06); addEventListener('scroll', cheio, { passive: true }); cheio();
