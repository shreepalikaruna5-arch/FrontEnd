const Input = ({lable,type,placeholder}) => {
    <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
             {lable}
            </label>
            <input
              type={type}
              placeholder={placeholder}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
}
export default Input;

