const pool = require("./pool");

async function addNewPokemon(box, slot, species, level, type1, type2, nickname, gender, mark) {
  console.log(box, slot, species, level, type1, type2, nickname, gender, mark)
  const newId = (await pool.query(`INSERT INTO pokemon (species, nickname, gender, level, type1, type2, mark)
    VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING pokemonid`, [species, nickname, gender, level, type1, type2 == "" ? "NULL" : type2, mark])).rows[0].pokemonid
  await pool.query(`INSERT INTO boxslots (boxid, slotid, pokemonid) VALUES ($1, $2, $3)`, [box, slot, newId])
}

async function getPokemonList() {
  const { rows } = await pool.query("SELECT * FROM pokemonlist")
  return rows
}

async function getBackgroundColor(boxId) {
  const color = (await pool.query("SELECT color FROM boxes WHERE boxId = $1", [boxId])).rows[0].color
  return color
}

async function getPokemonFromBox(boxId) {
  const { rows } = await pool.query(`SELECT * from boxSlots JOIN pokemon ON pokemon.pokemonId = boxSlots.pokemonId WHERE boxId = $1`, [boxId]);
  return rows;
}

async function updatePokemonNickname(nickname, pokemonId) {
  await pool.query("UPDATE pokemon SET nickname = $1 WHERE pokemonId = $2", [nickname, pokemonId]);
  return true
}

async function updatePokemonMark(newMark, pokemonId) {
  const currentMark = (await pool.query("SELECT mark FROM pokemon WHERE pokemonId = $1", [pokemonId])).rows[0].mark;
  console.log(currentMark, newMark)
  if (newMark != currentMark) {
    await pool.query("UPDATE pokemon SET mark = $1 WHERE pokemonId = $2", [newMark, pokemonId]);
  } else {
    await pool.query("UPDATE pokemon SET mark = 0 WHERE pokemonId = $1", [pokemonId]);
  }
  return true
}

async function swapSlotsWithinBox(boxId, slotId1, slotId2) {
  const slotId1notNull = (await pool.query("SELECT * from BoxSlots where boxid = $1 and slotid = $2", [boxId, slotId1])).rows.length != 0;
  const slotId2notNull = (await pool.query("SELECT * from BoxSlots where boxid = $1 and slotid = $2", [boxId, slotId2])).rows.length != 0;
  console.log(slotId1notNull, slotId2notNull)
  if (slotId1notNull && slotId2notNull)  {
    await pool.query(`
      UPDATE BoxSlots
        SET pokemonId = CASE
        WHEN slotId = $2 THEN (
          SELECT pokemonId FROM BoxSlots
          WHERE BoxID = $1 AND SlotId = $3
        )
        WHEN slotId = $3 THEN (
          SELECT pokemonId FROM BoxSlots
          WHERE BoxID = $1 AND SlotId = $2
        )
        END
        WHERE BoxID = $1
        AND SlotId IN ($2, $3);
    `, [boxId, slotId1, slotId2])
  } else if (slotId1notNull) {
    const pokemonId = (await pool.query("SELECT pokemonId FROM boxSlots WHERE boxId = $1 and slotId= $2", [boxId, slotId1])).rows[0].pokemonid
    await pool.query("UPDATE boxSlots SET slotId = $1 WHERE pokemonId = $2", [slotId2, pokemonId]);
  } else if (slotId2notNull) {
    const pokemonId = (await pool.query("SELECT pokemonId FROM boxSlots WHERE boxId = $1 and slotId= $2", [boxId, slotId2])).rows[0].pokemonid
    await pool.query("UPDATE boxSlots SET slotId = $1 WHERE pokemonId = $2", [slotId1, pokemonId]);
  }
  return true
}

async function getOpenSlot(boxId) {
  const {rows} = await pool.query(`
    SELECT s.slotid
    FROM generate_series(1, 30) AS s(slotid)
    WHERE NOT EXISTS (
      SELECT 1
      FROM boxslots bs
      WHERE bs.boxid = $1
      AND bs.slotid = s.slotid
    )
    ORDER BY s.slotid
    LIMIT 1;
  `, [boxId])

  const slotId = rows[0]?.slotid ?? null
  return slotId
}

async function movePokemon(newBoxId, pokemonId) {
  const newSlotId = await getOpenSlot(newBoxId)
  console.log(newSlotId)
  if (newSlotId === null) {
    return false
  }
  await pool.query(`
    UPDATE boxslots
    SET boxid = $1,
    slotid = $2
    WHERE pokemonid = $3;
  `, [newBoxId, newSlotId, pokemonId])
  return true
}


async function removePokemon(pokemonId) {
  await pool.query("DELETE FROM pokemon WHERE pokemonid = $1", [pokemonId]);
}

async function changeColor(boxId, color) {
  await pool.query("UPDATE boxes SET color = $2 where boxid = $1", [boxId, color])
}

module.exports = {
  getPokemonFromBox,
  swapSlotsWithinBox,
  updatePokemonMark,
  updatePokemonNickname,
  getOpenSlot,
  movePokemon,
  getBackgroundColor,
  getPokemonList,
  addNewPokemon,
  removePokemon,
  changeColor
};
