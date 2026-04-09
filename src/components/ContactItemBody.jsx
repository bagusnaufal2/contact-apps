import React from "react";

function ContatItemBody({name, tag}) {
    return (
        <div className="contat-item-body">
            <h3 className="contact-item__title">{name}</h3>
            <p className="contact-item__username">@{tag}</p>
        </div>
    )
}

export default ContatItemBody;