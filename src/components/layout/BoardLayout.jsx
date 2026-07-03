import { Children } from 'react'
import SideBar from './SideBar'
import TopBar from './TopBar'

function BoardLayout (){
    return(
        <div className='app_layout'>
            <SideBar/>

            <div className='page_area'>
                <TopBar/>

                <div className='content_layout'>
                    <main className='main_content'>
                        {children}
                    </main>
                {right && (
                    <aside className='right_pannel'>
                    {right}
                    </aside>
                )}

                </div>
            </div>
        </div>
    )
}
export default BoardLayout