'use client'
import { useState } from "react"
import { HOME_FAQS } from "@/content/home"

function Accordion() {
    const [activeKey, setActiveKey] = useState(1)

    const toggle = (key) => setActiveKey(activeKey === key ? null : key)

    return (
        <div className="accordion" id="accordionFAQ">
            {HOME_FAQS.map((item, i) => {
                const key = i + 1
                const isOpen = activeKey === key
                return (
                    <div className="accordion-item" key={key}>
                        <h2 className="accordion-header" onClick={() => toggle(key)}>
                            <button className={`accordion-button text-heading-5${isOpen ? '' : ' collapsed'}`}>
                                {item.q}
                            </button>
                        </h2>
                        <div className={`accordion-collapse collapse${isOpen ? ' show' : ''}`}>
                            <div className="accordion-body">{item.a}</div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default Accordion
