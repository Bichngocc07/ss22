import React from "react";
import { Card, Button } from "antd";

const { Meta } = Card;

const products = [
  {
    id: 1,
    name: "MacBook Air 2018",
    desc: "The reason I am selling the machine is because it is too much power for what I need",
    price: "30.000.000 đ",
    img: "https://cdn.tgdd.vn/Products/Images/44/228857/apple-macbook-air-2020-i5-1.jpg",
  },
  {
    id: 2,
    name: "MacBook Pro 2019",
    desc: "The reason I am selling the machine is because it is too much power for what I need",
    price: "30.000.000 đ",
    img: "https://cdn.tgdd.vn/Products/Images/44/220833/apple-macbook-pro-2019.jpg",
  },
];

export default function CartList() {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {products.map((p) => (
        <Card
          key={p.id}
          hoverable
          style={{ width: 300 }}
          cover={<img alt={p.name} src={p.img} />}
        >
          <Meta title={p.name} description={p.desc} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "15px",
            }}
          >
            <Button type="primary">Xem chi tiết</Button>
            <span style={{ fontWeight: "bold" }}>{p.price}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}
