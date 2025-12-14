import { useState } from "react";
import 鸿运 from "./assets/hongyun.png";
import 大吉 from "./assets/daji.png";
export default function App() {
  const [url, setUrl] = useState("");
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchService() {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:81/api/divination", {
        credentials: "include",
      });
      const { data } = await res.json();
      data === "鸿运" && setUrl(鸿运);
      data === "大吉" && setUrl(大吉);
    } catch (e) {
      setUrl("");
      alert("请求失败，请确保后端服务已启动, nginx配置正确, 注意解决跨域问题");
    } finally {
      setLoading(false);
    }
  }

  async function submitDivination() {
    if (url === "") {
      alert("请占卜运势后，输入昵称提交");
      return;
    }
    if (userName.trim() === "") {
      alert("请输入昵称后提交");
      return;
    }
    try {
      await fetch("http://localhost:81/api/submit", {
        method: "POST",
        headers: { "custom-header": "random header string" },
        body: JSON.stringify({ userName }),
      });
    } catch (error) {}
  }

  return (
    <div className="app">
      <h1>今日运势</h1>
      <div>
        <button onClick={fetchService}>开始占卜</button>
      </div>

      {loading ? (
        "占卜中..."
      ) : (
        <img src={url} style={{ width: "300px" }} alt="" />
      )}

      {url && (
        <div>
          <input
            type="text"
            placeholder="请输入昵称"
            onChange={(e) => setUserName(e.target.value)}
          />
          <button onClick={submitDivination}>提交运势</button>
        </div>
      )}

      <p>注意：请开启nginx和两个后端服务再进行操作验证。</p>
    </div>
  );
}
