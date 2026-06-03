import { useState, useEffect } from "react";

import { sendMessage }
from "../services/chatService";

import { getCart }
from "../services/cartService";

import ChatWindow
from "../components/ChatWindow";

import ChatInput
from "../components/ChatInput";

import SuggestedPrompts
from "../components/SuggestedPrompts";

import Navbar
from "../components/Navbar";

import CartSidebar
from "../components/CartSidebar";

import ProductGrid
from "../components/ProductGrid";

import SearchBar
from "../components/SearchBar";

import "../App.css";

type Message = {
  sender: string;
  text: string;
};

type CartItem = {
  name: string;
  price: string;
  quantity: number;
  total_price: string;
};

type CartData = {
  items: CartItem[];
  grandTotal: number;
};

function App() {

  const [searchTerm, setSearchTerm] =
  useState("");

  const [isTyping, setIsTyping] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [chat, setChat] =
    useState<Message[]>([]);

  const [cart, setCart] =
    useState<CartData>({
      items: [],
      grandTotal: 0,
    });

  const fetchCart =
    async () => {

      try {

        const data =
          await getCart();

        setCart(data);

      } catch (error) {

        console.error(error);

      }

    };

  useEffect(() => {

    fetchCart();

  }, []);

  const handleSend = async () => {

    if (!message.trim())
      return;

    const userMessage =
      message;

    setChat((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
    ]);

    setMessage("");

    try {

      setIsTyping(true);

      const response =
        await sendMessage(
          userMessage
        );

      setChat((prev) => [
        ...prev,
        {
          sender:
            "assistant",

          text:
            response.reply ||
            "No response generated",
        },
      ]);

      await fetchCart();

    } catch (error) {

      console.error(error);

      setChat((prev) => [
        ...prev,
        {
          sender:
            "assistant",

          text:
            "Something went wrong.",
        },
      ]);

    } finally {

      setIsTyping(false);

    }

  };

  const handleProductAdd =
    async (
      productName: string
    ) => {

      const prompt =
        `Add 1 ${productName} packet`;

      setChat((prev) => [
        ...prev,
        {
          sender: "user",
          text: prompt,
        },
      ]);

      try {

        setIsTyping(true);

        const response =
          await sendMessage(
            prompt
          );

        setChat((prev) => [
          ...prev,
          {
            sender:
              "assistant",

            text:
              response.reply ||
              "Added successfully",
          },
        ]);

        await fetchCart();

      } catch (error) {

        console.error(error);

      } finally {

        setIsTyping(false);

      }

    };

  return (

    <div className="app">

      <Navbar />

      <div className="content-layout">

        <aside
          className="
          assistant-sidebar
          "
        >

          <h2>
            🤖 AI Assistant
          </h2>

          <ChatWindow
            chat={chat}
            isTyping={isTyping}
          />

          <SuggestedPrompts
            onPromptClick={
              setMessage
            }
          />

          <ChatInput
            message={message}
            setMessage={
              setMessage
            }
            handleSend={
              handleSend
            }
          />

        </aside>

        <main
          className="
          catalog-section
          "
        >

          <div
            className="
            catalog-header
            "
          >

            <h2>
              Products
            </h2>

          </div>
          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />

          <ProductGrid
            searchTerm={searchTerm}
            onAddToCart={handleProductAdd}
          />

        </main>

      </div>

      <CartSidebar
        cart={cart}
      />

    </div>

  );

}

export default App;