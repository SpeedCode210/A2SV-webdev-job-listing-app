

export default async function LoadingHome() {
  return (<div className="w-screen h-screen flex flex-col items-center justify-center min-h-max">
    <div className="w-8 h-8 border-4 mb-4 border-indigo-700 border-t-transparent rounded-full animate-spin"></div>
    <span>Loading...</span>
  </div>);
}
