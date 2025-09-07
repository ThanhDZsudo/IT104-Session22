import React from 'react'
import "./header.scss"

function Header() {
    return (
        <>
            <div className='container'>
                <div className='todo-app'>
                    <div className='todo-item'>
                        <div>
                            <h1>Todo  List</h1>
                            <p>Get things done, one item at a time</p>
                            <hr />
                        </div>
                        <div className=''>
                            <del>code a todo list</del>
                            <input type="checkbox" />
                            <i className="fa-solid fa-trash"></i>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Header
