"use strict";

const states = {
  QUEUED: "Đang chờ", SUBMITTED: "Đã gửi lên Kaggle", RUNNING: "Đang xử lý",
  PERCEPTION_COMPLETED: "Đã phân tích", TRANSLATION_COMPLETED: "Đã dịch",
  COMPLETED: "Hoàn tất", FAILED: "Gặp lỗi",
};
const tasks = { perception: "Phân tích hình ảnh và âm thanh", translation: "Dịch lời thoại", synthesis: "Lồng tiếng video" };
const validId = /^[a-z0-9][a-z0-9_-]{0,62}$/;
const el = (id) => document.getElementById(id);
let request;

function message(text, error = false) {
  el("message").textContent = text;
  el("message").classList.toggle("error", error);
}

async function showJob(id, repositoryUrl) {
  request?.abort();
  request = new AbortController();
  el("result").hidden = true;
  el("download").hidden = true;
  el("download").removeAttribute("href");
  if (!validId.test(id)) {
    message("Dùng 1–63 chữ thường, số, gạch ngang hoặc gạch dưới. Bắt đầu bằng chữ hoặc số.", true);
    return;
  }
  history.replaceState(null, "", "?job_id=" + encodeURIComponent(id));
  message("Đang tra cứu…");
  try {
    const response = await fetch("./data/jobs/" + encodeURIComponent(id) + ".json", {
      cache: "no-store", signal: request.signal,
    });
    if (response.status === 404) {
      message("Chưa tìm thấy tác vụ được chia sẻ với mã này. Nếu vừa bật chia sẻ, hãy thử lại sau khi Pages cập nhật.");
      return;
    }
    if (!response.ok) throw new Error();
    const row = await response.json();
    if (row.job_id !== id || !Object.hasOwn(states, row.status) || !Object.hasOwn(tasks, row.task)) throw new Error();
    const date = new Date(row.updated_at);
    if (!Number.isFinite(date.getTime())) throw new Error();
    el("result-id").textContent = id;
    el("status").textContent = states[row.status];
    el("task").textContent = tasks[row.task];
    el("updated").dateTime = row.updated_at;
    el("updated").textContent = date.toLocaleString("vi-VN");
    const url = repositoryUrl + "/releases/download/" + id + "/final_dubbed_" + id + ".mp4";
    if (row.status === "COMPLETED" && row.download_url === url) {
      el("download").href = url;
      el("download").hidden = false;
    }
    el("result").hidden = false;
    message("Đã tải trạng thái được chia sẻ gần nhất.");
  } catch (error) {
    if (error.name !== "AbortError") message("Không tải được trạng thái. Hãy thử lại.", true);
  }
}

async function boot() {
  const response = await fetch("./config.json");
  if (!response.ok) throw new Error();
  const config = await response.json();
  const repo = "https://github.com/" + config.pipelineRepository;
  el("repo-link").href = repo;
  el("release-link").href = repo + "/releases/new";
  el("workflow-link").href = repo + "/actions/workflows/" + config.workflowFile;
  el("search").disabled = false;
  el("status-form").addEventListener("submit", (event) => {
    event.preventDefault();
    showJob(el("job-id").value.trim(), repo);
  });
  const job = new URLSearchParams(location.search).get("job_id");
  if (job) {
    el("job-id").value = job;
    await showJob(job, repo);
  }
}
boot().catch(() => message("Không tải được cấu hình trang. Hãy tải lại.", true));
