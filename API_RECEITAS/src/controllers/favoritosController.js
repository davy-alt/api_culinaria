import favoritoModel from "../models/favoritosModel.js";
import receitaModel from "../models/receitaModels.js";
import usuarioModel from "../models/usuarioModel.js";

export const cadastrarFavorita = async (request, response) => {
    const {usuarioId, receitaId, dataAdicionada, categoria, observacoes, prioridade, tentativasPreparo} = request.body

    if(!usuarioId){
        response.status(400).json({mensagem: "Campo usuario id nao pode ser nulo"})
        return
    }

     if(!receitaId){
        response.status(400).json({mensagem: "Campo receita id nao pode ser nulo"})
        return
    }

     if(!dataAdicionada){
        response.status(400).json({mensagem: "Campo data adicionada nao pode ser nulo"})
        return
    }

     if(!categoria){
        response.status(400).json({mensagem: "Campo categoria nao pode ser nulo"})
        return
    }

     if(!observacoes){
        response.status(400).json({mensagem: "Campo observacoes nao pode ser nulo"})
        return
    }

     if(!prioridade){
        response.status(400).json({mensagem: "Campo prioridade nao pode ser nulo"})
        return
    }

     if(!tentativasPreparo){
        response.status(400).json({mensagem: "Campo tentativas preparo nao pode ser nulo"})
        return
    }

    const novafavorita = {
        usuarioId,
        receitaId,
        dataAdicionada,
        categoria,
        observacoes,
        prioridade,
        tentativasPreparo
    }
    try {
        const usuario = await usuarioModel.findOne({
            where: {
                id: usuarioId
            }
        })

        if(!usuario){
            response.status(404).json({mensagem: "Esse usuário não existe"})
            return
        }

        const receita = await receitaModel.findOne({
            where: {
                id: receitaId
            }
        })

        if(!receita){
            response.status(404).json({mensagem: "Essa receita não existe"})
            return
        }

        const newfav = await favoritoModel.create(novafavorita)
        response.status(201).json({mensagem:"receita favoritada com sucesso"}, newfav)
    } catch (error) {
        console.log(error)
        response.status(500).json({mensagem:"erro interno ao favoritar receita"})
    }
    
}