const router = require('express').Router()
const {
  getMenuItems,
  searchMenu,
  createMenuItem,
  toggleAvailability,
} = require('../controllers/menuController')

router.get('/', getMenuItems)
router.get('/search', searchMenu)
router.post('/', createMenuItem)
router.patch('/:id/availability', toggleAvailability)

module.exports = router
