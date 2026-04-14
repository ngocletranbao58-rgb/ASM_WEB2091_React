import React from "react";
import {
    DashboardOutlined,
    ProductOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Menu } from "antd";
import { useNavigate, useLocation } from "react-router-dom";

type MenuItem = Required<MenuProps>["items"][number];

const SidebarMenu = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const items: MenuItem[] = [
        { key: 'dashboard', label: 'Dashboard', icon: <DashboardOutlined /> },

        {
            key: "product",
            icon: <ProductOutlined />,
            label: "QL sản phẩm",
            children: [
                { key: "products", label: "Danh sách sản phẩm" },
                { key: "products/add", label: "Thêm mới sản phẩm" }
            ],
        },

        {
            key: "category",
            icon: <ProductOutlined />,
            label: "QL danh mục",
            children: [
                { key: "category", label: "Danh sách danh mục" },
                { key: "category/add", label: "Thêm mới danh mục" }
            ],
        },
    ];

    const handleClick = ({ key }: any) => {
        navigate(`/admin/${key}`);
    };

    return (
        <Menu
            selectedKeys={[location.pathname.replace('/admin/', '')]}
            mode="inline"
            theme="dark"
            items={items}
            onClick={handleClick}
        />
    );
};

export default SidebarMenu;