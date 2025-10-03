import { Notification } from "../components/Notification.js";
// 后端接口基础地址
const BASE_URL = "http://localhost:8080";

// 通用请求工具
const request = async (url, method = "GET", data = null) => {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(`${BASE_URL}${url}`, options);
  if (!response.ok) {
    Notification.show(
      `请求失败：${response.status} ${response.statusText}`,
      "error"
    );
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// 笔记接口集合（与 Java 后端 REST 接口对应）
export const noteApi = {
  // 获取所有笔记
  getList: () => request("/api/notes"),

  // 获取单条笔记
  getById: (id) => request(`/api/notes/detail`,"POST",id),

  // 创建笔记
  create: (note) => request("/api/notes/create", "POST", note),

  // 更新笔记
  update: (id, note) => request(`/api/notes/update`, "POST", note),

  // 删除笔记
  delete: (id) => request(`api/notes/delete`, "POST",id),
};
