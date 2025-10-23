/*********************************************************************
 * Functionalities of the "Search bar with Filters" page
 * 
 * @author (Anyanwu Benedict Chuwkwuemeka)
 * @version 0.01
*********************************************************************/

    const devPg = `https://acbennny.netlify.app`;
    const catalogItems = 
    {
        "dfrgeefdsdx": 
        {
            ctg_name: `Black high-heel shoes`,
            ctg_cost: 120,
            ctg_dpmt: `footwear`,
            ctg_img: `images/1.jpg`,
        },
        "2e2cww2cqcve": 
        {
            ctg_name: `Blue-plaid long sleeve shirt`,
            ctg_cost: 45,
            ctg_dpmt: `shirt`,
            ctg_img: `images/2.jpg`,
        },
        "4v34et3vtb4rtfyy8": 
        {
            ctg_name: `Red turtle-neck sweater`,
            ctg_cost: 40,
            ctg_dpmt: `sweatshirt`,
            ctg_img: `images/3.jpg`,
        },
        "5t43wsdf0293ese32q": 
        {
            ctg_name: `Solid Winter boots`,
            ctg_cost: 67,
            ctg_dpmt: `footwear`,
            ctg_img: `images/4.jpg`,
        },
        "fesdfdeq3ws2ws": 
        {
            ctg_name: `Blue ripped jeans (slim-fit)`,
            ctg_cost: 69,
            ctg_dpmt: `jeans`,
            ctg_img: `images/5.jpg`,
        },
        "3revtb4e21tby536t": 
        {
            ctg_name: `Light grey hoodie`,
            ctg_cost: 35,
            ctg_dpmt: `sweatshirt`,
            ctg_img: `images/6.jpg`,
        },
    };
    const dflt_nav_msg = `Add an item to cart`;
    let cart_items = {};
    let navDispTmr = null;
    let navDisplay;
    let viewCartBtn;
    let cartTtlItems;
    let cartBox;
    let cartPymtBox;
    let cartPymtTtl;
    let cartPymtAtn;
    let ctgCards;


    window.addEventListener("load", () => 
    {
        const catalogGrid = document.querySelector(".catalog");
        let ctgStruct = ``;

        Object.entries(catalogItems).forEach(([key, item]) => 
        {
            ctgStruct += 
            `
                <div class="ctg_item" data-ctg-id="${key}" data-dpmt="${item.ctg_dpmt}">
                    <div class="ctg_card">
                        <div class="ctg_img">
                            <img src="${item.ctg_img}" alt="image of ${item.ctg_name}" class="ctg_src">
                        </div>
                        <div class="ctg_info">
                            <h4 class="ctg_name">${item.ctg_name}</h4>
                            <p class="ctg_cost">$${item.ctg_cost}</p>
                        </div>
                    </div>
                </div>
            `;
        });

        catalogGrid.innerHTML = ctgStruct;


        // Definitions
        resetCartBtn = document.querySelector(".reset_cart_btn");
        navDisplay = document.querySelector(".view_cart_fld");
        viewCartBtn = document.querySelector(".view_cart_btn");
        cartTtlItems = document.querySelector(".cart_ttl_items");
        cartBox = document.querySelector(".cart_box");
        cartPymtBox = document.querySelector(".cart_pymt_box");
        cartPymtTtl = document.querySelector(".cart_pymt_ttl");
        cartPymtAtn = document.querySelector(".card_pymt_atn");
        ctgCards = document.querySelectorAll(".ctg_item");

        // Clear cart
        resetCartBtn.addEventListener("click", clearCart);

        // Add an item to cart
        ctgCards.forEach((btn) =>
        {
            btn.addEventListener("click", () => 
            {
                if((btn.classList.contains("selected"))) return;

                try
                {
                    const id = btn.getAttribute("data-ctg-id");

                    cart_items[`${id}`] = 
                    {
                        cart_name: catalogItems[`${id}`].ctg_name,
                        cart_cost: catalogItems[`${id}`].ctg_cost,
                        cart_amt: 1,
                    }

                    dispCartItems();
                    tglNotEmptyState();
                    dispCustomMsg("Item added to cart");

                    btn.classList.add("selected");
                }
                catch(error)
                {
                    console.error(error);
                }
            });
        });
    });


    // Show a custom message on nav bar
    function dispCustomMsg(text)
    {
        if((typeof text === "string") && (text !== ""))
        {
            clearTimeout(navDispTmr);
            navDisplay.textContent = `${text}`;

            navDispTmr = setTimeout(() => 
            {
                clearTimeout(navDispTmr);
                navDisplay.textContent = `${dflt_nav_msg}`;
            }, 2500);
        }
    }

    
    // Clear all items in cart and reset everything
    function clearCart()
    {
        if((Object.values(cart_items).length <= 0)) return alert("Your cart is empty.");

        const cfrmClear = confirm("Clear cart?");

        if(!cfrmClear) return;

        try
        {
            cart_items = {};
            dispCartItems()

            ctgCards.forEach((card) => 
            {
                if((card.classList.contains("selected"))) card.classList.remove("selected");
            });

            tglNotEmptyState();
            dispCustomMsg("Cart cleared successfully");
        }
        catch(err)
        {
            console.error(err);
            const goReload = confirm("An error occured. Reload page?");
            if(goReload) window.location.reload();
        }
    }

    
    // Toggles classes for elements that utitlise the "not_empty" class
    function tglNotEmptyState()
    {
        if(((Object.values(cart_items).length > 0)))
        {
            if(!(viewCartBtn.classList.contains("not_empty"))) viewCartBtn.classList.add("not_empty");
            if(!(cartPymtBox.classList.contains("not_empty"))) cartPymtBox.classList.add("not_empty");
            if(!(cartPymtAtn.classList.contains("not_empty"))) cartPymtAtn.classList.add("not_empty");
            cartPymtAtn.addEventListener("click", cartPayNow);
            cartPymtAtn.disabled = false;
        }
        else
        {
            if((viewCartBtn.classList.contains("not_empty"))) viewCartBtn.classList.remove("not_empty");
            if((cartPymtBox.classList.contains("not_empty"))) cartPymtBox.classList.remove("not_empty");
            if((cartPymtAtn.classList.contains("not_empty"))) cartPymtAtn.classList.remove("not_empty");
            cartPymtAtn.removeEventListener("click", cartPayNow);
            cartPymtAtn.disabled = true;
        }
    }


    // Display items in cart
    function dispCartItems()
    {
        let cartStruct = ``;
        let cartTtlCost = 0;

        Object.entries(cart_items).forEach(([key, item]) => 
        {
            const itemTtlCost = (item.cart_cost * item.cart_amt)
            cartTtlCost += itemTtlCost;
            cartStruct +=
            `
                <div class="cart_item" data-cart-id="${key}">
                    <div class="cart_info">
                        <h4 class="cart_name">${item.cart_name}</h4>
                        <p class="cart_cost">$<span class="cart_num">${itemTtlCost}</span></p>
                    </div>
                    <div class="cart_atn">
                        <div class="cart_amt">
                            <button type="button" class="cart_amt_btn cart_amt_minus search_icon_bdr" title="Add one LESS item">
                                <div class="search_icon_box">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="search_icon_svg">
                                        <path fill-rule="evenodd" d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12S6.477 2 12 2s10 4.477 10 10m-6.25 0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1 0-1.5h6a.75.75 0 0 1 .75.75" clip-rule="evenodd" />
                                    </svg>
                                </div>
                            </button>
                            <div class="cart_amt_disp">
                                <span class="cart_amt_txt">${item.cart_amt}</span>
                            </div>
                            <button type="button" class="cart_amt_btn cart_amt_add search_icon_bdr" title="Add one MORE item">
                                <div class="search_icon_box">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="search_icon_svg">
                                        <path fill-rule="evenodd" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2S2 6.477 2 12s4.477 10 10 10m.75-13a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25z" clip-rule="evenodd" />
                                    </svg>
                                </div>
                            </button>
                            <button type="button" class="cart_amt_btn cart_item_del search_icon_bdr" title="Remove item from cart">
                                <div class="search_icon_box">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="search_icon_svg">
                                        <path d="M3 6.524c0-.395.327-.714.73-.714h4.788c.006-.842.098-1.995.932-2.793A3.68 3.68 0 0 1 12 2a3.68 3.68 0 0 1 2.55 1.017c.834.798.926 1.951.932 2.793h4.788c.403 0 .73.32.73.714a.72.72 0 0 1-.73.714H3.73A.72.72 0 0 1 3 6.524" />
                                        <path fill-rule="evenodd" d="M11.596 22h.808c2.783 0 4.174 0 5.08-.886c.904-.886.996-2.34 1.181-5.246l.267-4.187c.1-1.577.15-2.366-.303-2.866c-.454-.5-1.22-.5-2.753-.5H8.124c-1.533 0-2.3 0-2.753.5s-.404 1.289-.303 2.866l.267 4.188c.185 2.906.277 4.36 1.182 5.245c.905.886 2.296.886 5.079.886m-1.35-9.811c-.04-.434-.408-.75-.82-.707c-.413.043-.713.43-.672.864l.5 5.263c.04.434.408.75.82.707c.413-.044.713-.43.672-.864zm4.329-.707c.412.043.713.43.671.864l-.5 5.263c-.04.434-.409.75-.82.707c-.413-.044-.713-.43-.672-.864l.5-5.264c.04-.433.409-.75.82-.707" clip-rule="evenodd" />
                                    </svg>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

        cartBox.innerHTML = cartStruct;

        cartTtlItems.textContent = `Your cart (${Object.entries(cart_items).length})`;
        cartPymtTtl.textContent = `$${cartTtlCost}`;

        tglNotEmptyState();
        addCartItemsEvListeners();
    }


    // Adds listeners for customizing the items in cart
    function addCartItemsEvListeners()
    {
        const minusAmtBtns = document.querySelectorAll(".cart_amt_minus");
        const addAmtBtns = document.querySelectorAll(".cart_amt_add");
        const deleteItemBtns = document.querySelectorAll(".cart_item_del");

        minusAmtBtns.forEach((btn) => 
        {
            btn.addEventListener("click", (e) => 
            {
                try
                {
                    const parentElem = e.target.closest(".cart_item");

                    if(!parentElem) throw new Error("parentElem not found");

                    const parentElemId = parentElem.getAttribute("data-cart-id");

                    if((typeof parentElemId !== "string") || (parentElemId === "")) throw new Error("parentElemId not found");

                    const curAmt = Number(cart_items[`${parentElemId}`].cart_amt) || 1;

                    if((typeof curAmt !== "number") || (isNaN(curAmt))) throw new Error("Invalid amount (or none) found");

                    if((curAmt == 1))
                    {
                        cart_items[`${parentElemId}`].cart_amt = 1;
                        alert("You must have a minimum of one (1)");
                    }
                    else if((curAmt > 1))
                    {
                        cart_items[`${parentElemId}`].cart_amt = (curAmt - 1);
                    }
                    else
                    {
                        throw new Error("amount is not valid");
                    }

                    dispCartItems();
                }
                catch(err)
                {
                    console.error(err)
                }
            });
        });

        addAmtBtns.forEach((btn) => 
        {
            btn.addEventListener("click", (e) => 
            {
                try
                {
                    const parentElem = e.target.closest(".cart_item");

                    if(!parentElem) throw new Error("parentElem not found");

                    const parentElemId = parentElem.getAttribute("data-cart-id");

                    if((typeof parentElemId !== "string") || (parentElemId === "")) throw new Error("parentElemId not found");

                    const curAmt = Number(cart_items[`${parentElemId}`].cart_amt) || 1;

                    if((typeof curAmt !== "number") || (isNaN(curAmt))) throw new Error("Invalid amount (or none) found");

                    if((curAmt == 100))
                    {
                        cart_items[`${parentElemId}`].cart_amt = 100;
                        alert("You've reached the max number of copies available");
                    }
                    else if((curAmt < 100))
                    {
                        cart_items[`${parentElemId}`].cart_amt = (curAmt + 1);
                    }
                    else
                    {
                        throw new Error("amount is not valid");
                    }

                    dispCartItems();
                }
                catch(err)
                {
                    console.error(err)
                }
            });
        });

        deleteItemBtns.forEach((btn) => 
        {
            btn.addEventListener("click", (e) => 
            {
                try
                {
                    const parentElem = e.target.closest(".cart_item");

                    if(!parentElem) throw new Error("parentElem not found");

                    const parentElemId = parentElem.getAttribute("data-cart-id");

                    if((typeof parentElemId !== "string") || (parentElemId === "")) throw new Error("parentElemId not found");

                    if(confirm("Remove item?"))
                    {
                        delete cart_items[`${parentElemId}`];
                        document.querySelector(`.ctg_item[data-ctg-id='${parentElemId}']`).classList.remove("selected");
                    }

                    dispCartItems();
                }
                catch(err)
                {
                    console.error(err)
                }
            });
        });
    }


    // Pay now button (Does not pay)
    function cartPayNow()
    {
        if((Object.entries(catalogItems).length > 0) && (Object.entries(cart_items).length > 0))
        {
            const viewAll = confirm(
                `
                    Hey, thanks for checking out this project.\n
                    Hit the button below to view all my other projects\n
                    or visit '${devPg}'.
                `
            );
            
            if((viewAll)) window.open(devPg, '_blank');
        }
        else
        {
            alert("Cart is Empty");
        }
    }

