"use client";

import { useState } from "react";
import { Layout, Menu, Breadcrumb } from "antd";

const { Header, Content, Footer } = Layout;

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  // Define breadcrumb based on current page
  const breadcrumbItems = {
    home: ["Home"],
    about: ["Home", "About"],
    contact: ["Home", "Contact"],
  };

  // Define page content
  const renderPage = () => {
    switch (currentPage) {
      case "about":
        return (
          <>
            <h1 style={{ color: "#004080" }}>Tentang Kami</h1>
            <p>
              Kami adalah perusahaan kecil yang bergerak di bidang desain web
              modern. Visi kami adalah membantu UMKM tampil profesional di
              dunia digital.
            </p>
          </>
        );
      case "contact":
        return (
          <>
            <h1 style={{ color: "#004080" }}>Kontak Kami</h1>
            <p>
              Hubungi kami melalui email di{" "}
              <a href="mailto:info@company.com">info@company.com</a> atau
              telepon di 0812-3456-7890.
            </p>
          </>
        );
      default:
        return (
          <>
            <h1 style={{ color: "#004080" }}>Selamat Datang</h1>
            <p>
              Ini adalah halaman utama perusahaan kecil kami. Kami menyediakan
              layanan desain website yang kreatif dan ramah bagi bisnis Anda.
            </p>
          </>
        );
    }
  };

  return (
    <Layout style={{ minHeight: "100vh", background: "#f0f5ff" }}>
      <Header
        style={{
          background: "#1890ff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[currentPage]}
          onClick={(e) => setCurrentPage(e.key)}
          style={{
            background: "transparent",
            fontWeight: "500",
            fontSize: "16px",
          }}
          items={[
            { key: "home", label: "Home" },
            { key: "about", label: "About" },
            { key: "contact", label: "Contact" },
          ]}
        />
      </Header>

      <Content style={{ padding: "0 50px", marginTop: 24 }}>
       <Content style={{ padding: "0 50px", marginTop: 24 }}>
  <Breadcrumb
    style={{ margin: "16px 0" }}
    items={(breadcrumbItems[currentPage] || []).map((item) => ({
      title: item,
    }))}
  />
</Content>


        <div
          style={{
            padding: 24,
            minHeight: 360,
            background: "#fff",
            borderRadius: 8,
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          {renderPage()}
        </div>
      </Content>

      <Footer style={{ textAlign: "center", background: "#e6f7ff" }}>
        ©2025 Perusahaan Kecil | Dibuat dengan Ant Design
      </Footer>
    </Layout>
  );
}
