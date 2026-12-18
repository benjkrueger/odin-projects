const { Router } = require("express");
const indexRouter = Router();
const db = require("../db/queries");
const COLORS = {
    "Crimson Red": "#DC143C",
    "Sunset Orange":"#FD5E53",
    "Goldenrod": "#DAA520",
    "Teal": "#008080",
    "Sky Blue": "#87CEEB",
    "Slate Gray": "#708090",
    "Forest Green": "#228B22",
    "Amethyst Purple": "#9966CC"
}

function getColor(color) {
    const length = Object.keys(COLORS).length
    let i = 0
    Object.entries(COLORS).forEach(([key, value], index) => {
        console.log(index, color, key)
        if (color === value) {
            i = index === length - 1 ? 0 : index + 1
        }
    })
    const key = Object.keys(COLORS)[i]; 
    console.log(key, COLORS[key])
    return key
}


indexRouter.get("/", async (req, res) => {
    res.redirect("/1")
});

indexRouter.get("/:boxid", async (req, res) => {
    const boxid = req.params.boxid
    if (!Number.isInteger(Number(boxid)) || Number(boxid) < 1 || Number(boxid) > 30) {
        return res.status(404).json({error: `Invalid Box Number: ${boxid}`})
    }
    const color = COLORS[await db.getBackgroundColor(boxid)]
    const pokemonList = await db.getPokemonList();
    console.log(color)
    const pokemons = await db.getPokemonFromBox(req.params.boxid);
    res.render("index", { boxid: `${req.params.boxid}`, pokemons: pokemons, color:color, pokemonList: pokemonList });
});

indexRouter.post("/", async (req, res) => {
    console.log("POST", req.body)
    res.redirect(`/${req.body.box}`)
})

indexRouter.post("/mark/:mark", async (req, res) => {
    const mark = req.params.mark
    const pokemonId = req.body.pokemonId
    const currentBox = req.body.currentBox
    await db.updatePokemonMark(mark, pokemonId);
    res.redirect(`/${currentBox}`)
});

indexRouter.post("/name", async (req, res) => {
    const nickname = req.body.nickname
    const pokemonId = req.body.pokemonId
    const currentBox = req.body.currentBox
    await db.updatePokemonNickname(nickname, pokemonId);
    res.redirect(`/${currentBox}`)
});

indexRouter.post("/swap/:boxid", async (req, res) => {
    const boxId = req.params.boxid
    const newSlotId = req.body.newSlotId
    const oldSlotId = req.body.oldSlotId
    console.log(boxId, newSlotId, oldSlotId)
    await db.swapSlotsWithinBox(boxId, oldSlotId, newSlotId)
    res.sendStatus(400)
})

indexRouter.post("/move", async (req, res) => {
    const currentBox = req.body.currentBox
    const moveToBox = req.body.moveToBox
    const pokemonId = req.body.pokemonId
    const ans = await db.movePokemon(moveToBox, pokemonId)
    res.redirect(`/${currentBox}`)
})


indexRouter.post("/add", async (req, res) => {
    const pokemonList = await db.getPokemonList();
    const pokemon = pokemonList.find((p) => p.species === req.body.species);
    const species = pokemon.species
    const type1 = pokemon.type1
    const type2 = pokemon.type2
    const slotId = req.body.slotid
    const boxId = req.body.boxid
    const nickname = req.body.nickname
    const gender = req.body.gender
    const level = req.body.level
    console.log(req.body)
    await db.addNewPokemon(boxId, slotId, species, level, type1, type2, nickname, gender)
    res.redirect(`/${boxId}`)
})

indexRouter.post("/remove", async (req, res) => {
    const currentBox = req.body.currentBox
    const pokemonId = req.body.pokemonId
    await db.removePokemon(pokemonId)
    res.redirect(`/${currentBox}`)
})

indexRouter.post("/color", async (req, res) => {
    const currentBox = req.body.currentBox
    const color = getColor(req.body.color)
    await db.changeColor(currentBox, color)
    res.redirect(`/${currentBox}`)
})




module.exports = indexRouter;






/*




indexRouter.post("/move", async (req, res) => {
    console.log("POST move", req.body)
    const boxid = req.body.currentBox
    const moveToBox = req.body.moveToBox
    if (!Number.isInteger(Number(boxid)) || Number(boxid) < 1 || Number(boxid) > 30) {
        return res.status(404).json({error: `Invalid Box Number: ${boxid}`})
    }
    //console.log(currentBox, pokemonId, moveToBox)
    res.redirect(`/${req.body.currentBox}`)
    
})


indexRouter.post("/name", async (req, res) => {
    console.log("POST name", req.body)

    //console.log(currentBox, pokemonId, nickname)
    res.redirect(`/${req.body.currentBox}`)
})

indexRouter.post("/:box_number/swap", async (req, res) => {
    const boxid = req.params.box_number
    if (!Number.isInteger(Number(boxid)) || Number(boxid) < 1 || Number(boxid) > 30) {
        return res.status(404).json({error: `Invalid Box Number: ${boxid}`})
    }
    const pokemonIds = req.body.map(obj => obj.pokemonId)
    const slotIds = req.body.map(obj => obj.slotId)
    await db.swapPokemonSlots(pokemonIds, slotIds)
    res.json({success:true})
})

indexRouter.post("/:box_number/mark", async (req, res) => {
    const boxid = req.params.box_number
    if (!Number.isInteger(Number(boxid)) || Number(boxid) < 1 || Number(boxid) > 30) {
        return res.status(404).json({error: `Invalid Box Number: ${boxid}`})
    }
    await db.updatePokemonMark(req.body[0].pokemonId, req.body[0].mark)
    res.json({success:true})
})
*/