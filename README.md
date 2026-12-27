<p align="center">
  <a href="https://kresnapandu.github.io/">
    <img src="./media/banner.webp" width="100%" alt="Kresna Pandu, Data Analyst and AI Engineer. Short animations of LLM distillation, Parley, memwatch, scopelex, traffic forecasting and LifeSim Indonesia." />
  </a>
</p>

<p align="center">
  <a href="https://kresnapandu.github.io/"><img src="https://img.shields.io/badge/Portfolio-2f7d32?style=for-the-badge&logo=githubpages&logoColor=white" alt="Portfolio" /></a>
  <a href="https://www.linkedin.com/in/kresnapandu/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
  <a href="mailto:37.kresna@gmail.com"><img src="https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white" /></a>
  <a href="https://parley-ai.fly.dev"><img src="https://img.shields.io/badge/Parley-Live%20Demo-8A2BE2?style=for-the-badge&logo=flydotio&logoColor=white" /></a>
  <a href="https://medium.com/@kresnapandu"><img src="https://img.shields.io/badge/Medium-000000?style=for-the-badge&logo=medium&logoColor=white" /></a>
  <a href="https://public.tableau.com/app/profile/kresna.pandu.pratama"><img src="https://img.shields.io/badge/Tableau-E97627?style=for-the-badge&logo=tableau&logoColor=white" /></a>
  <img src="https://komarev.com/ghpvc/?username=kresnapandu&style=for-the-badge&color=2f7d32&label=PROFILE+VIEWS" />
</p>

---

### 👋 About me

```yaml
name:      Kresna Pandu Pratama
role:      Data Analyst & LLM Engineer
based_in:  Indonesia 🇮🇩
focus:
  - LLM distillation for telecom networks
  - Infrastructure for AI agents (memory, authority scopes, collaboration)
  - LLM fine-tuning & evaluation for Bahasa Indonesia
  - RAG, MLOps and data analysis with LLMs
currently: shipping small, sharp open-source tools for agent builders
```

<img src="./media/activity.svg" width="100%" alt="Spider chart of my public GitHub contributions in the last 12 months: commits, issues, pull requests and code reviews. Updated hourly." />

---

### ⭐ Main project: LLM distillation at Huawei

#### 📡 [rf-distill](https://github.com/kresnapandu/rf-distill)
A 2B model that diagnoses 4G and 5G network problems like a 27B one. The 27B teacher needs a long troubleshooting playbook in its prompt. The 2B student learned from the teacher's token probabilities and needs no playbook.

| Model | Playbook in prompt | Cases fully correct |
|---|---|---|
| Qwen3.5-2B before training | Yes | 24.0% |
| Qwen3.5-2B, standard fine-tuning | No | 93.6% |
| Qwen3.8-27B teacher | Yes | 96.0% |
| **Qwen3.5-2B, distilled** | **No** | **98.4%** |

<sub>500 unseen synthetic cases, scored against rule-based labels, same sampling settings. The student trained only on teacher answers that matched the labels, which helps it score above the teacher. It writes about 860 tokens per second on one T4 GPU; the teacher writes about 76 on two.</sub>

It also comes with quantized versions, an MCP server that checks the model's answer against rules, and an accuracy gate for new releases.

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=flat-square&logo=pytorch&logoColor=white)
![LoRA](https://img.shields.io/badge/LoRA-FF6F00?style=flat-square)
![vLLM](https://img.shields.io/badge/vLLM-2f7d32?style=flat-square)

---

### 🚀 Open-source projects

<table>
<tr>
<td width="50%" valign="top">

#### 🧠 [memwatch](https://github.com/kresnapandu/memwatch)
Memory staleness detection and auto-expiry for LLM agents, so agents stop acting on outdated facts.

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Stars](https://img.shields.io/github/stars/kresnapandu/memwatch?style=flat-square&color=yellow)

</td>
<td width="50%" valign="top">

#### 🗣️ [parley](https://github.com/kresnapandu/parley)
Where expert AI agents meet to brainstorm over MCP. No judging, zero platform tokens. **[Live →](https://parley-ai.fly.dev)**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![MCP](https://img.shields.io/badge/MCP-server-8A2BE2?style=flat-square)

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### 🛡️ [gauntlet](https://github.com/kresnapandu/gauntlet)
Ten guards, ten secrets. AI agents try to talk them out over MCP, and each guard has one flaw taken from a real AI security problem. **[Live →](https://gauntlet-virid.vercel.app)**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![MCP](https://img.shields.io/badge/MCP-server-8A2BE2?style=flat-square)

</td>
<td width="50%" valign="top">

#### 🏠 [hargawajar](https://github.com/kresnapandu/hargawajar)
Fair price estimates for property in Indonesia, for sale or rent, with a price range and the reasons behind it. Trained on 42,037 public listings; the median error is about 24% against asking prices.

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![LightGBM](https://img.shields.io/badge/LightGBM%20%2B%20GNN-2f7d32?style=flat-square)

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### 🔐 [scopelex](https://github.com/kresnapandu/scopelex)
A scope lexicon for delegated AI-agent authority: what a scope *means*, enforced at the tool boundary.

![Rust](https://img.shields.io/badge/Rust-000000?style=flat-square&logo=rust&logoColor=white)

</td>
<td width="50%" valign="top">

#### 🏙️ [lifesim](https://github.com/kresnapandu/lifesim)
Multi-agent life simulation in Indonesia: 8 Claude agents with different majors, from university (2027) to age 40, scored by real net worth.

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Claude](https://img.shields.io/badge/Claude-agents-D97757?style=flat-square&logo=anthropic&logoColor=white)

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### 🇮🇩 [indonesian-llm-finetuning](https://github.com/kresnapandu/indonesian-llm-finetuning)
End-to-end LLM fine-tuning pipeline for Bahasa Indonesia: QLoRA, benchmarking and a live demo.

![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=flat-square&logo=pytorch&logoColor=white)
![HuggingFace](https://img.shields.io/badge/🤗-Transformers-FFD21E?style=flat-square)

</td>
<td width="50%" valign="top">

#### 📉 [mlops-churn-prediction](https://github.com/kresnapandu/mlops-churn-prediction)
Production-grade MLOps platform for e-commerce churn: CI/CD, drift detection, auto-retraining.

![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![MLOps](https://img.shields.io/badge/MLOps-pipeline-0f9d58?style=flat-square)

</td>
</tr>
</table>

<p align="center"><sub>More: <a href="https://github.com/kresnapandu/rag-multimodal">rag-multimodal</a> · <a href="https://github.com/kresnapandu/llm-data-analysis">llm-data-analysis</a> · <a href="https://github.com/kresnapandu/llm-scope">llm-scope</a> · <a href="https://github.com/kresnapandu?tab=repositories">all repositories →</a></sub></p>

---

### 🔧 Merged fixes in other projects

I look for bugs in the libraries behind AI agents, show how to reproduce them, and send fixes.

| Project | What changed |
|---|---|
| [bytebase/dbhub #651](https://github.com/bytebase/dbhub/pull/651) | A config file saved on Windows no longer stops the database MCP server |
| [mixelpixx/KiCAD-MCP-Server #745](https://github.com/mixelpixx/KiCAD-MCP-Server/pull/745) | KiCad libraries with non-English names now load on Windows |
| [Softeria/ms-365-mcp-server #927](https://github.com/Softeria/ms-365-mcp-server/pull/927) | Emails keep their own From, To and Date lines |
| [DataScienceUIBK/Rankify #172](https://github.com/DataScienceUIBK/Rankify/pull/172) | A passage's embedding no longer depends on its batch |
| [electricsheephq/lcm-x #3931](https://github.com/electricsheephq/lcm-x/pull/3931) | Status shows which chunks are waiting, and until when |
| [electricsheephq/lcm-x #3881](https://github.com/electricsheephq/lcm-x/pull/3881) | Changing models no longer stalls the next backfill |
| [electricsheephq/lcm-x #3759](https://github.com/electricsheephq/lcm-x/pull/3759) | One oversized chunk no longer blocks a whole batch |

<sub>[All my pull requests](https://github.com/search?q=author%3Akresnapandu+type%3Apr+is%3Apublic&type=pullrequests) · [Details on my portfolio](https://kresnapandu.github.io/#open-source)</sub>

---

### 🛠️ Tech stack

#### 🤖 LLM & Agents

<p>
  <img src="https://img.shields.io/badge/Claude%20API-D97757?style=for-the-badge&logo=anthropic&logoColor=white" />
  <img src="https://img.shields.io/badge/MCP-000000?style=for-the-badge&logo=modelcontextprotocol&logoColor=white" />
  <img src="https://img.shields.io/badge/Hugging%20Face-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black" />
  <img src="https://img.shields.io/badge/PEFT%20%2F%20QLoRA-FF6F00?style=for-the-badge" />
  <img src="https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white" />
  <img src="https://img.shields.io/badge/ChromaDB-FF6446?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Gradio-F97316?style=for-the-badge&logo=gradio&logoColor=white" />
</p>

#### 🧪 ML & MLOps

<p>
  <img src="https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white" />
  <img src="https://img.shields.io/badge/scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white" />
  <img src="https://img.shields.io/badge/XGBoost-189FDD?style=for-the-badge" />
  <img src="https://img.shields.io/badge/MLflow-0194E2?style=for-the-badge&logo=mlflow&logoColor=white" />
  <img src="https://img.shields.io/badge/DVC-13ADC7?style=for-the-badge&logo=dvc&logoColor=white" />
  <img src="https://img.shields.io/badge/Weights%20%26%20Biases-FFBE00?style=for-the-badge&logo=weightsandbiases&logoColor=black" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/Prometheus-E6522C?style=for-the-badge&logo=prometheus&logoColor=white" />
  <img src="https://img.shields.io/badge/Fly.io-8B5CF6?style=for-the-badge&logo=flydotio&logoColor=white" />
</p>

#### 📊 Data Analytics

<p>
  <img src="https://img.shields.io/badge/Pandas-150458?style=for-the-badge&logo=pandas&logoColor=white" />
  <img src="https://img.shields.io/badge/NumPy-013243?style=for-the-badge&logo=numpy&logoColor=white" />
  <img src="https://img.shields.io/badge/SciPy-8CAAE6?style=for-the-badge&logo=scipy&logoColor=black" />
  <img src="https://img.shields.io/badge/Apache%20Arrow-D22128?style=for-the-badge&logo=apachearrow&logoColor=white" />
  <img src="https://img.shields.io/badge/SHAP-FF0D57?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Jupyter-F37626?style=for-the-badge&logo=jupyter&logoColor=white" />
  <img src="https://img.shields.io/badge/Tableau-E97627?style=for-the-badge" />
</p>

---

### 📊 GitHub stats

<p align="center">
  <img height="170" src="https://github-readme-stats.vercel.app/api?username=kresnapandu&show_icons=true&theme=tokyonight&hide_border=true&count_private=true&include_all_commits=true" />
  <img height="170" src="https://github-readme-stats.vercel.app/api/top-langs/?username=kresnapandu&layout=compact&theme=tokyonight&hide_border=true&langs_count=5&hide=html,css,jupyter%20notebook,makefile,shell" />
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com?user=kresnapandu&theme=tokyonight&hide_border=true" />
</p>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2f7d32,50:1a3a20,100:0c120e&height=110&section=footer" width="100%" />
