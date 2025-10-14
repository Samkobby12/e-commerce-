function Footer() {
    return(
        <footer className="w-full bg-blue-100 dark:bg-gray-900 dark:text-gray-300 shadow-inner mt-8 py-6 transition-colors duration-300">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col jus#tify-center items-center">
              <p className="text-gray-400 text-sm text-center md:text-right">
                 © {new Date().getFullYear()} GoalConnect Ltd. All rights reserved.
              </p>
               <p className="text-sm text-gray-400 mt-4 text-center"> Made with ❤️ by GoalConnect</p>
            </div>
        </footer>
    )
}

export default Footer