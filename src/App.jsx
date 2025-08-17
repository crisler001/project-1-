import './style.css'
import CompanyTable from './components/ProductCard.jsx';
function App() {
  const companyData = [
  {
      id: 1,
      image: "/images/shoes.jfif",
      name: "Nike Air Zoom Pegasus 39",
      price: "₱6,495",
      description: "Lightweight and breathable running shoes designed for comfort and performance. Perfect for daily runs and training sessions."
    },
    {
      id: 2,
      image: "/images/shoes1.jfif",
      name: "Adidas Ultraboost 22",
      price: "₱9,500",
      description: "Premium cushioning and energy return technology. Built for both casual wear and long-distance running with style."
    },
];

  return (
    <div>
      <CompanyTable companyData={companyData} />
    </div>
  )
}

export default App
