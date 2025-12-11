export default function TestPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-blue-600 dark:text-blue-400">
        CSS Test - If you can see colors, CSS is working!
      </h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-red-500 text-white p-4 rounded-lg text-center">
          Red
        </div>
        <div className="bg-blue-500 text-white p-4 rounded-lg text-center">
          Blue
        </div>
        <div className="bg-green-500 text-white p-4 rounded-lg text-center">
          Green
        </div>
        <div className="bg-yellow-500 text-black p-4 rounded-lg text-center">
          Yellow
        </div>
      </div>
      
      <div className="space-y-4 max-w-md">
        <input 
          type="text" 
          placeholder="Test input field" 
          className="w-full p-2 border rounded"
        />
        <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          Test Button
        </button>
      </div>
    </div>
  )
}
