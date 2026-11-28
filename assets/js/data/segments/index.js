// Registro de segmentos. Para adicionar um novo: crie um arquivo nesta pasta
// seguindo o formato de moda.js e acrescente-o à lista abaixo — nada mais precisa mudar.
import moda from './moda.js';
import eletronicos from './eletronicos.js';
import calcados from './calcados.js';
import perfumaria from './perfumaria.js';
import mercado from './mercado.js';
import moveis from './moveis.js';
import acessorios from './acessorios.js';
import autopecas from './autopecas.js';
import petshop from './petshop.js';

export const segments = [moda, eletronicos, calcados, perfumaria, mercado, moveis, acessorios, autopecas, petshop];
export const getSegment = (id) => segments.find((s) => s.id === id) || segments[0];
