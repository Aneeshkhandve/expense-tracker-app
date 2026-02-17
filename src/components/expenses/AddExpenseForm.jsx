import { useContext, useState } from "react";
import { Utensils, Car, ShoppingCart, Wallet, Package } from "lucide-react";
import { TransactionsContext } from "../../context/Transactionscontext";
import { ToastContainer, toast } from 'react-toastify';
const categories = [
  { name: "Food", icon: Utensils, colour: "bg-red-500" },
  { name: "Transport", icon: Car, colour: "bg-yellow-500" },
  { name: "Shopping", icon: ShoppingCart, colour: "bg-blue-500" },
  { name: "Others", icon: Package, colour: "bg-orange-500" },
];

export default function AddExpenseForm() {
  const { addTransaction } = useContext(TransactionsContext);
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [selected, setSelected] = useState({ income: false, expense: true });
  const [selectedCat, setSelectedCat] = useState({
    Food: true,
    Transport: false,
    Shopping: false,
    Others: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const categoryObj = categories.find((cat) => cat.name === category);
    if (title === "" || amount === "") return;
    const newTransaction = {
      id: Date.now(),
      title,
      amount: Number(amount),
      type,
      category: type==="income"? "income" : category,
      icon: type === "income" ? Wallet : categoryObj.icon, 
      colour: type === "income" ? "bg-green-500" : categoryObj.colour,
    };
    addTransaction(newTransaction);
    toast.success("Transaction added successfully");
    setAmount("");
    setTitle("");
  };

  const handleTypeClick = (e) => {
    const name = e.target.name;
    setType(name);
    setSelected({
      income: false,
      expense: false,
      [name]: true,
    });
  };

  const handleCategoryClick = (name) => {
    setCategory(name);
    setSelectedCat({
      Food: false,
      Transport: false,
      Shopping: false,
      Others: false,
      [name]: true,
    });
  };

  return (
    <>
    <ToastContainer />
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md space-y-5"
    >
      <label className="text-sm font-medium mb-2">Title</label>
      <input
        placeholder="Title..."
        className="bg-gray-200 rounded-lg block w-full p-2"
        type="text"
        name="title"
        onChange={(e) => setTitle(e.target.value)}
        id=""
      />

      <label className="text-sm font-medium mb-2">Amount</label>
      <input
        placeholder="Amount"
        className="bg-gray-200 rounded-lg block w-full p-2"
        type="number"
        name="amount"
        onChange={(e) => setAmount(e.target.value)}
        id=""
      />

      <div className="">
        <label className="block text-sm font-medium mb-2">Type</label>
        <div className="flex rounded-lg p-1 w-full gap-2 mb-4">
          <button
          type="button"
            name="income"
            onClick={handleTypeClick}
            className={`bg-green-500 text-white py-2 text-sm font-medium transition w-1/2 rounded-xl cursor-pointer
              ${selected.income ? "border-3 border-blue-500" : ""}
              `}
          >
            Income
          </button>
          <button
          type="button"
            name="expense"
            onClick={handleTypeClick}
            className={`bg-red-500 text-white py-2 text-sm font-medium transition w-1/2 rounded-xl cursor-pointer
              ${selected.expense ? "border-3 border-blue-500" : ""}
              `}
          >
            Expense
          </button>
        </div>

        {type === "expense" && (
          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((category) => {
                const Icon = category.icon;
                const col = category.colour;
                return (
                  <button
                  type="button"
                    key={category.name}
                    name={category.name}
                    onClick={() => handleCategoryClick(category.name)}
                    className={`bg-gray-200 rounded-xl flex items-center gap-2 p-2 cursor-pointer transition-all duration-200 ${
                      selectedCat[category.name]
                        ? "border-2 border-blue-600 scale-105"
                        : "border border-transparent"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 flex items-center justify-center rounded-full ${col}`}
                    >
                      <Icon />
                    </div>
                    {category.name}
                    {console.log(category.name)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="submit"
          className="w-full mt-5 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition cursor-pointer"
        >
          Add {type === "expense" ? "Expense" : "Income"}
        </button>
      </div>
    </form>
    </>
  );
}
