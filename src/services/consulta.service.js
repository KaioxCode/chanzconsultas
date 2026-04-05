
import fetch from "node-fetch";

const TOKEN_DIRECTD = process.env.TOKEN_DIRECTD;
const KEY_APILAYER = process.env.KEY_APILAYER;
const KEY_RAPIDAPI = process.env.KEY_RAPIDAPI;

export async function consultar(tipo,dado){

  let url="";
  let options={method:"GET",headers:{}};

  switch(tipo){

    case 'cep':
      url=`https://viacep.com.br/ws/${dado.replace(/\D/g,'')}/json/`;
      break;

    case 'chassi':
      url=`https://apiv3.directd.com.br/api/ConsultaVeicular?CHASSI=${encodeURIComponent(dado)}&TOKEN=${TOKEN_DIRECTD}`;
      break;

    case 'placa':
      url=`https://apiv3.directd.com.br/api/ConsultaVeicular?PLACA=${encodeURIComponent(dado)}&TOKEN=${TOKEN_DIRECTD}`;
      break;

    case 'cpf':
      url=`https://apiv3.directd.com.br/api/CadastroPessoaFisicaPlus?CPF=${dado.replace(/\D/g,'')}&TOKEN=${TOKEN_DIRECTD}`;
      break;

    case 'cnpj':
      url=`https://receitaws.com.br/v1/cnpj/${dado.replace(/\D/g,'')}`;
      options.headers={'User-Agent':'ChanzAPI'};
      break;

    case 'email':
      url=`https://api.apilayer.com/email_verification/${encodeURIComponent(dado)}`;
      options.headers={apikey:KEY_APILAYER};
      break;

    case 'telefone':
      url=`https://api.apilayer.com/number_verification/validate?number=${encodeURIComponent(dado)}`;
      options.headers={apikey:KEY_APILAYER};
      break;

    case 'ip':
      url=`http://ip-api.com/json/${encodeURIComponent(dado)}`;
      break;

    case 'motor':
      url=`https://wsdenatran.estaleiro.serpro.gov.br/v1/veiculos/motor/${encodeURIComponent(dado)}`;
      break;

    case 'renavam':
      url=`https://wsdenatran.estaleiro.serpro.gov.br/v1/veiculos/renavam/${encodeURIComponent(dado)}`;
      break;

   case 'nome':

  url = `https://consulta-nome1.p.rapidapi.com/nome.php?nome=${encodeURIComponent(dado)}`;

  options.headers = {
    'Content-Type': 'application/json',
    'x-rapidapi-host': 'consulta-nome1.p.rapidapi.com',
    'x-rapidapi-key': '953247521fmshb9c525d84b6f59fp1c4b89jsnf768371fd7fd'
  };

  break;

    default:
      throw new Error("Tipo não suportado");
  }

  const r=await fetch(url,options);

  return await r.json();
}
