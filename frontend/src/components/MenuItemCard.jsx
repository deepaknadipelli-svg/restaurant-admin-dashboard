function MenuItemCard({ item, onToggle }) {
    return (
      <div
        style={{
          border: '1px solid #ccc',
          padding: '12px',
          marginBottom: '10px',
          borderRadius: '6px',
        }}
      >
        <h3>{item.name}</h3>
        <p>Category: {item.category}</p>
        <p>Price: ₹{item.price}</p>
        <p>
          Status:{' '}
          <strong>
            {item.isAvailable ? 'Available' : 'Unavailable'}
          </strong>
        </p>
  
        <button onClick={() => onToggle(item._id)}>
          Toggle Availability
        </button>
      </div>
    )
  }
  
  export default MenuItemCard
  