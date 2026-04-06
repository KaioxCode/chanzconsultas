import fetch from "node-fetch";

const TOKEN_DIRECTD = process.env.TOKEN_DIRECTD;
const KEY_APILAYER = process.env.KEY_APILAYER;
const KEY_RAPIDAPI = process.env.KEY_RAPIDAPI;

export async function consultar(tipo, dado) {
  let url = "";
  let options = {
    method: "GET",
    headers: {}
  };

  switch (tipo) {
    case "chassi":
      url = `https://apiv3.directd.com.br/api/ConsultaVeicular?CHASSI=${encodeURIComponent(dado)}&TOKEN=${TOKEN_DIRECTD}`;
      break;

    case "placa":
      url = `https://apiv3.directd.com.br/api/ConsultaVeicular?PLACA=${encodeURIComponent(dado)}&TOKEN=${TOKEN_DIRECTD}`;
      break;

    case "email":
      url = `https://api.apilayer.com/email_verification/${encodeURIComponent(dado)}`;
      options.headers = {
        apikey: KEY_APILAYER
      };
      break;

    case "telefone":
      url = `https://api.apilayer.com/number_verification/validate?number=${encodeURIComponent(dado)}`;
      options.headers = {
        apikey: KEY_APILAYER
      };
      break;

    case "motor":
      url = `https://wsdenatran.estaleiro.serpro.gov.br/v1/veiculos/motor/${encodeURIComponent(dado)}`;
      break;

    case "renavam":
      url = `https://wsdenatran.estaleiro.serpro.gov.br/v1/veiculos/renavam/${encodeURIComponent(dado)}`;
      break;

    case "cep":
      url = `https://viacep.com.br/ws/${dado.replace(/\D/g, "")}/json/`;
      break;

    case "cpf":
      url = `https://apiv3.directd.com.br/api/CadastroPessoaFisicaPlus?CPF=${dado.replace(/\D/g, "")}&TOKEN=${TOKEN_DIRECTD}`;
      break;

    case "cnpj":
      url = `https://receitaws.com.br/v1/cnpj/${dado.replace(/\D/g, "")}`;
      options.headers = {
        "User-Agent": "ChanzAPI"
      };
      break;

    case "ip":
      url = `http://ip-api.com/json/${encodeURIComponent(dado)}?fields=status,message,country,regionName,city,lat,lon,isp,query,timezone,as,zip`;
      break;

    case "nome":
      url = `https://consulta-nome1.p.rapidapi.com/nome.php?nome=${encodeURIComponent(dado)}`;
      options.headers = {
        "Content-Type": "application/json",
        "x-rapidapi-host": "consulta-nome1.p.rapidapi.com",
        "x-rapidapi-key": KEY_RAPIDAPI
      };
      break;

    default:
      throw new Error("tipo não suportado");
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`erro na consulta externa: ${response.status}`);
  }

  const data = await response.json();
  return data;
}