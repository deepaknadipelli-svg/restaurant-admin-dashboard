const MenuItem = require('../models/MenuItem')

exports.getMenuItems = async (req, res) => {
  const { category, isAvailable } = req.query
  let filter = {}

  if (category) filter.category = category
  if (isAvailable !== undefined)
    filter.isAvailable = isAvailable === 'true'

  const items = await MenuItem.find(filter)
  res.json(items)
}

exports.searchMenu = async (req, res) => {
  const { q } = req.query
  if (!q) return res.json([])

  const items = await MenuItem.find({
    $text: { $search: q },
  })
  res.json(items)
}

exports.createMenuItem = async (req, res) => {
  const item = await MenuItem.create(req.body)
  res.status(201).json(item)
}

exports.toggleAvailability = async (req, res) => {
  const item = await MenuItem.findById(req.params.id)
  item.isAvailable = !item.isAvailable
  await item.save()
  res.json(item)
}
