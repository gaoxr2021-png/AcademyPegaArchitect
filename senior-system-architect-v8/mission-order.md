# Senior System Architect (v8) 学习路线顺序表

来源：https://academy.pega.com/mission/senior-system-architect/v8（Pega Platform '25，2026-09-19 抓取）。
本文件与本路线的学习页、`index.html` 放在同一目录 `senior-system-architect-v8/`，由 `pega-study-page` skill 读写。

路线结构与 System Architect 不同：路线页上先列 **3 个嵌套 Mission**（各自包含若干 Module / Challenge），再列 **18 个直属项**。官方标注总时长 44 h 55 min（含嵌套 Mission 的展开时间）；各项标注时长合计约 22.5 h。

文件编号规则：**Module 和 Challenge 都编号**，按路线页顺序从 01 到 50 连续递增：嵌套 Mission 里的项按 Mission 出现顺序先编（01 到 32），直属项接着编（33 到 50）。2026-12-05 补录：嵌套 Mission 页末尾的 **Mission Exercise** 卡片当初漏编，Application Development Intermediate 的那一个插为 12，原 12 到 48 顺延为 13 到 49（Mission Test 不编号）。同日又把 Case Management Intermediate 的 Mission Exercise（TCR 实例，4 个 User Story，US-3201 到 US-3204）补录为 23，原 23 到 49 再顺延为 24 到 50；Data and Integration Intermediate 的 exercise 页登录后仍返回 403，按用户决定（2026-12-06）跳过、不编号。用户会跳着学，被跳过的项编号留空，不要挪用。
如果路线页更新导致顺序变化，以用户已有文件的编号为准，新项目接着往后编，并更新本表。

"必修"列：路线页或嵌套 Mission 页上标了 **Required** 的项。要拿到路线徽章必须完成所有必修项才能解锁 mission test。Mission 级别的 Required 标记（Application Development Intermediate、Data and Integration Intermediate 两个 Mission 本身是 Required）不等于其下每一项都必修，表里只按项级别标。

**编号规则中的 URL**：表里带 Academy 链接，用户只说"生成 25"时可直接用该链接抓取，不必再要链接。URL 里的 `/in/92306` 是"在 SSA 路线内查看"的上下文参数，可保留。

## 一、嵌套 Mission：Application Development Intermediate（v6，Required，6 Modules + 5 Challenges + 1 Mission Exercise）

| 编号 | 类型 | 模块 / 挑战名 | 规模 | 时长 | 必修 | Academy 链接 | 已生成 |
|---|---|---|---|---|---|---|---|
| 01 | Module | Creating a Pega Platform application | 3 Topics | 50 min | | https://academy.pega.com/module/creating-pega-platform-application/v8/in/92331 || 01.Creating-a-Pega-Platform-application.html |
| 02 | Module | Application versioning | 1 Topic | 15 min | | https://academy.pega.com/module/application-versioning/v7/in/92331 || 02.Application-versioning.html |
| 03 | Challenge | Skimming a Ruleset | 2 Tasks | 10 min | | https://academy.pega.com/challenge/skimming-ruleset/v8/in/92306/92331 || 03.Skimming-a-Ruleset.html |
| 04 | Module | Application Rulesets | 3 Topics | 35 min | | https://academy.pega.com/module/application-rulesets/v8/in/92331 || 04.Application-Rulesets.html |
| 05 | Challenge | Configuring application Rulesets | 1 Task | 5 min | | https://academy.pega.com/challenge/configuring-application-rulesets/v9/in/92306/92331 || 05.Configuring-application-Rulesets.html |
| 06 | Module | Circumstancing Case processing | 4 Topics | 50 min | | https://academy.pega.com/module/circumstancing-case-processing/v6/in/92331 || 06.Circumstancing-Case-processing.html |
| 07 | Challenge | Circumstancing Rules on a single variable | 2 Tasks | 10 min | | https://academy.pega.com/challenge/circumstancing-rules-single-variable/v10/in/92306/92331 || 07.Circumstancing-Rules-on-a-single-variable.html |
| 08 | Challenge | Circumstancing Rules on multiple variables | 3 Tasks | 20 min | | https://academy.pega.com/challenge/circumstancing-rules-multiple-variables/v10/in/92306/92331 || 08.Circumstancing-Rules-on-multiple-variables.html |
| 09 | Module | Rule resolution | 5 Topics | 1 h | | https://academy.pega.com/module/rule-resolution/v8/in/92331 || 09.Rule-resolution.html |
| 10 | Module | Application migration | 2 Topics | 20 min | | https://academy.pega.com/module/application-migration/v7/in/92331 || 10.Application-migration.html |
| 11 | Challenge | Exporting an application | 2 Tasks | 10 min | | https://academy.pega.com/challenge/exporting-application/v10/in/92331 || 11.Exporting-an-application.html |
| 12 | Exercise | Application Development Intermediate Mission Exercise | 3 Tasks（User Stories） | 1 h | | https://academy.pega.com/mission/application-development-intermediate/v6/exercise || 12.Application-Development-Intermediate-Mission-Exercise.html |

## 二、嵌套 Mission：Case Management Intermediate（v7，选修，5 Modules + 5 Challenges + 1 Mission Exercise）

| 编号 | 类型 | 模块 / 挑战名 | 规模 | 时长 | 必修 | Academy 链接 | 已生成 |
|---|---|---|---|---|---|---|---|
| 13 | Module | Extending Service-Level Agreement configurations | 2 Topics | 25 min | | https://academy.pega.com/module/extending-service-level-agreement-configurations/v7/in/92306/92316 | 13.Extending-Service-Level-Agreement-configurations.html |
| 14 | Challenge | Overriding Case Urgency | 2 Tasks | 10 min | | https://academy.pega.com/challenge/overriding-case-urgency/v8/in/92306/92316 | 14.Overriding-Case-Urgency.html |
| 15 | Module | Parallel processing | 4 Topics | 35 min | | https://academy.pega.com/module/parallel-processing/v7/in/92306/92316 | 15.Parallel-processing.html |
| 16 | Challenge | Configuring parallel processing | 4 Tasks | 20 min | | https://academy.pega.com/challenge/configuring-parallel-processing/v9/in/92306/92316 | 16.Configuring-parallel-processing.html |
| 17 | Module | Managing concurrent Case access | 1 Topic | 15 min | | https://academy.pega.com/module/managing-concurrent-case-access/v7/in/92306/92316 | 17.Managing-concurrent-Case-access.html |
| 18 | Challenge | Configuring Case locking | 1 Task | 10 min | | https://academy.pega.com/challenge/configuring-case-locking/v7/in/92306/92316 | 18.Configuring-Case-locking.html |
| 19 | Module | Flow Action processing | 2 Topics | 20 min | | https://academy.pega.com/module/flow-action-processing/v7/in/92306/92316 | 19.Flow-Action-processing.html |
| 20 | Challenge | Configuring Flow Action post-processing | 2 Tasks | 10 min | | https://academy.pega.com/challenge/configuring-flow-action-post-processing/v9/in/92306/92316 | 20.Configuring-Flow-Action-post-processing.html |
| 21 | Module | Organization records | 3 Topics | 25 min | | https://academy.pega.com/module/organization-records/v8/in/92306/92316 | 21.Organization-records.html |
| 22 | Challenge | Updating Assignment routing | 2 Tasks | 10 min | | https://academy.pega.com/challenge/updating-assignment-routing/v9/in/92306/92316 | 22.Updating-Assignment-routing.html |
| 23 | Exercise | Case Management Intermediate Mission Exercise | 4 Tasks（User Stories） | 1 h | | https://academy.pega.com/mission/case-management-intermediate/v7/exercise | 23.Case-Management-Intermediate-Mission-Exercise.html |

## 三、嵌套 Mission：Data and Integration Intermediate（v7，Required，5 Modules + 4 Challenges）

| 编号 | 类型 | 模块 / 挑战名 | 规模 | 时长 | 必修 | Academy 链接 | 已生成 |
|---|---|---|---|---|---|---|---|
| 24 | Module | Field values | 1 Topic | 15 min | | https://academy.pega.com/module/field-values/v9/in/92306/92336 | 24.Field-values.html |
| 25 | Module | Validating data against a pattern | 1 Topic | 10 min | | https://academy.pega.com/module/validating-data-against-pattern/v6/in/92306/92336 | 25.Validating-data-against-a-pattern.html |
| 26 | Challenge | Validating data against a pattern | 3 Tasks | 10 min | | https://academy.pega.com/challenge/validating-data-against-pattern/v8/in/92306/92336 | 26.Validating-data-against-a-pattern-Challenge.html |
| 27 | Module | Keyed Data Pages | 1 Topic | 15 min | ✔ | https://academy.pega.com/module/keyed-data-pages/v7/in/92306/92336 | 27.Keyed-Data-Pages.html |
| 28 | Challenge | Sourcing a page property with a keyed Data Page | 3 Tasks | 10 min | ✔ | https://academy.pega.com/challenge/sourcing-page-property-keyed-data-page/v9/in/92306/92336 | 28.Sourcing-a-page-property-with-a-keyed-Data-Page.html |
| 29 | Module | Exchanging data with other applications | 2 Topics | 30 min | ✔ | https://academy.pega.com/module/exchanging-data-other-applications/v7/in/92306/92336 | 29.Exchanging-data-with-other-applications.html |
| 30 | Challenge | Creating a SOAP connector | 4 Tasks | 20 min | ✔ | https://academy.pega.com/challenge/creating-soap-connector/v9/in/92306/92336 | 30.Creating-a-SOAP-connector.html |
| 31 | Challenge | Accessing a Pega application using the Pega API | 2 Tasks | 5 min | | https://academy.pega.com/challenge/accessing-pega-application-using-pega-api/v9/in/92306/92336 | 31.Accessing-a-Pega-application-using-the-Pega-API.html |
| 32 | Module | Integration errors | 3 Topics | 30 min | | https://academy.pega.com/module/integration-errors/v7/in/92306/92336 | 32.Integration-errors.html |

## 四、路线直属项（9 Modules + 9 Challenges）

| 编号 | 类型 | 模块 / 挑战名 | 规模 | 时长 | 必修 | Academy 链接 | 已生成 |
|---|---|---|---|---|---|---|---|
| 33 | Module | Access control | 5 Topics | 1 h 5 min | ✔ | https://academy.pega.com/module/access-control/v4/in/92306 | 33.Access-control.html |
| 34 | Challenge | Securing an application using attribute-based access control | 4 Tasks | 30 min | ✔ | https://academy.pega.com/challenge/securing-application-using-attribute-based-access-control/v9/in/92306 | 34.Securing-an-application-using-attribute-based-access-control.html |
| 35 | Challenge | Using RBAC to manage access to dashboards | 4 Tasks | 30 min | ✔ | https://academy.pega.com/challenge/using-rbac-manage-access-dashboards/v1/in/92306 | 35.Using-RBAC-to-manage-access-to-dashboards.html |
| 36 | Module | Securing and auditing data | 2 Topics | 30 min | | https://academy.pega.com/module/securing-and-auditing-data/v5/in/92306 | 36.Securing-and-auditing-data.html |
| 37 | Challenge | Auditing changes to the value of fields | 2 Tasks | 5 min | | https://academy.pega.com/challenge/auditing-changes-value-fields/v9/in/92306 | 37.Auditing-changes-to-the-value-of-fields.html |
| 38 | Module | Define run-time settings | 1 Topic | 20 min | | https://academy.pega.com/module/define-run-time-settings/v7/in/92306 | 38.Define-run-time-settings.html |
| 39 | Module | Activities and Automations | 3 Topics | 35 min | | https://academy.pega.com/module/activities-and-automations/v7/in/92306 | 39.Activities-and-Automations.html |
| 40 | Challenge | Automating actions when a property value changes | 3 Tasks | 15 min | | https://academy.pega.com/challenge/automating-actions-when-property-value-changes/v8/in/92306 | 40.Automating-actions-when-a-property-value-changes.html |
| 41 | Module | Background processing | 4 Topics | 50 min | ✔ | https://academy.pega.com/module/background-processing/v8/in/92306 | 41.Background-processing.html |
| 42 | Challenge | Queuing a task for background processing | 1 Task | 30 min | ✔ | https://academy.pega.com/challenge/queuing-task-background-processing/v9/in/92306 | 42.Queuing-a-task-for-background-processing.html |
| 43 | Module | Measuring system performance | 5 Topics | 1 h 20 min | | https://academy.pega.com/module/measuring-system-performance/v8/in/92306 | 43.Measuring-system-performance.html |
| 44 | Module | Reviewing log files | 2 Topics | 25 min | | https://academy.pega.com/module/reviewing-log-files/v7/in/92306 | 44.Reviewing-log-files.html |
| 45 | Module | Debugging system performance | 4 Topics | 1 h 20 min | | https://academy.pega.com/module/debugging-system-performance/v7/in/92306 | 45.Debugging-system-performance.html |
| 46 | Challenge | Assessing application performance | 2 Tasks | 10 min | | https://academy.pega.com/challenge/assessing-application-performance/v11/in/92306 | 46.Assessing-application-performance.html |
| 47 | Challenge | Debugging Constellation applications | 6 Tasks | 1 h 15 min | | https://academy.pega.com/challenge/debugging-constellation-applications/v3/in/92306 | 47.Debugging-Constellation-applications.html |
| 48 | Module | Extending UI options | 5 Topics | 1 h 10 min | | https://academy.pega.com/module/extending-ui-options/v3/in/92306 | 48.Extending-UI-options.html |
| 49 | Challenge | Blending Traditional UI and Constellation | 5 Tasks | 30 min | | https://academy.pega.com/challenge/blending-traditional-ui-and-constellation/v3/in/92306 | 49.Blending-Traditional-UI-and-Constellation.html |
| 50 | Challenge | Exploring the DX API | 7 Tasks | 1 h | | https://academy.pega.com/challenge/exploring-dx-api/v3/in/92306 | 50.Exploring-the-DX-API.html |

注意：25 和 26 同名（一个 Module 一个 Challenge）。生成 Challenge 页时文件名加 `-Challenge` 后缀区分：`26.Validating-data-against-a-pattern-Challenge.html`。

## 与 System Architect 路线的衔接

本路线的前置是 System Architect（`../system-architect-v8/`）和 Constellation Adoption；后续是 Lead System Architect（v5）。练习实例多用 **HRApps / TGB（候选人招聘、入职、薪资）** 场景，与 SA 路线的 GoGoRoad 不同。

写本路线学习页时，凡是 SA 路线已有笔记的概念（Data Page、SLA、Routing、Validation、Persona 等），用绿色 `box tip` 回指 `../system-architect-v8/NN.xxx.html` 的具体小节；SA 页面不必反向补链。已知的自然对应：

| SSA 项 | 回指 SA 笔记 |
|---|---|
| 12 Application Development Intermediate Mission Exercise | 本路线 03 / 05 / 07 / 11 换 TCR 实例再做一遍；CSA 40 的 2.2（字段 Visibility）、54 Configuring UI elements |
| 13 Extending SLA configurations、14 Overriding Case Urgency | 19 Completing work on time、20 Escalating late work |
| 15 Parallel processing、16 Configuring parallel processing | 02 Defining a Case Lifecycle（Process 并行）、38 Creating a child Case、39 Pausing and resuming（Spinoff / Join 对照）、12 Designing the Data Model（Embedded data）、33 Declare Expression |
| 17 Managing concurrent Case access、18 Configuring Case locking | 38 Creating a child Case（父子 Case 的锁继承）、16 Routing Assignments to users |
| 19 Flow Action processing、20 Configuring Flow Action post-processing | 45 / 46 Application data manipulation（Data Transform）、49 Saving data to a system of record（savable Data Page）、21 Sending emails（Participants） |
| 17 Managing concurrent Case access | 16 Routing Assignments to users（锁定与路由同属 Case 访问） |
| 21 Organization records、22 Updating Assignment routing | 16 Routing Assignments to users、19 Completing work on time、22 Creating and managing teams of users |
| 23 Case Management Intermediate Mission Exercise | 34 Skipping a Process or a Stage、35 Adding optional Actions、47 Using Data Transforms |
| 24 Field values、25/26 Validating data against a pattern | 10 The Data Model（2.2）、12 Designing the Data Model（Picklist）、42 Validating data against business logic、43 Validating data in Dev Studio、44 Validating data |
| 27 Keyed Data Pages、28 Sourcing a page property… | 10 The Data Model、11 Creating a data relationship、48 Accessing sourced data in a Case |
| 29 Exchanging data with other applications、30 Creating a SOAP connector | 10 The Data Model（系统记录）、47 Using Data Transforms、48 Accessing sourced data in a Case（2.1 连接器数据源）、49 |
| 31 Accessing a Pega application using the Pega API | 53 Managing application access through Personas（Access group） |
| 32 Integration errors | 48 Accessing sourced data in a Case（刷新策略）、60 Testing Pega Platform applications（Convert to test） |
| 33 Access control、34 Securing an application using ABAC、35 Using RBAC to manage access to dashboards | 51 Application security（3.3 三种授权模型）、52 Managing application access（ARO、Access Deny、Production level）、53 Managing application access through Personas、55/56（门户与 Main navigation） |
| 36 Securing and auditing data、37 Auditing changes to the value of fields | 40 Configuring and automating child Cases（2.4 加 History 标签）、51 Application security |
| 38 Define run-time settings | 52 Managing application access（2.5 Production level）、41 Creating and setting application variables（对照 Configuration settings） |
| 39 Activities and Automations、40 Automating actions when a property value changes | 29 Automation shapes、47 Using Data Transforms、33 Using Decision tables and Decision trees（Declare Expression）、40 Configuring and automating child Cases（2.2 Configure 对话框）、61 Debugging application errors（Tracer） |
| 41 Background processing、42 Queuing a task for background processing | 21 Sending emails during Case processing、29 Automation shapes（App Studio 没有 Run in background）、61 Debugging application errors |
| 43 Measuring system performance、44 Reviewing log files、45 Debugging system performance、46 Assessing application performance | 61 Debugging application errors（Tracer、第 3 节 Constellation 工具）、48 Accessing sourced data in a Case（1.6 Scope、3.2 刷新选项）、23 Team application development（2.5 Guardrail / Branch quality metrics） |
| 47 Debugging Constellation applications | 61 Debugging application errors（第 3 节）、47 Using Data Transforms、14 Creating Views |
| 33 Access control、34/35 ABAC/RBAC | 03 Inviting users to an application、51/52/53（若已生成） |
| 48 Extending UI options、49 Blending Traditional UI and Constellation | 13 Application user interface design（2.2 View / Template / Widget）、14 Creating Views、54 Configuring UI elements、55 Configuring Portal content（Channel、Portal、主题）、56 Creating a Constellation Portal（Create menu） |
| 50 Exploring the DX API | 47 Using Data Transforms（AllowedStartingFields）、30 Automating workflow decisions（1.7 Local / Connector Action）、61 Debugging application errors（第 3 节） |
| 01 Creating a Pega Platform application | 26 Modular architecture and enterprise reuse（Topic 2 同题，SSA 版五层）、07/08 Blueprint、27 Creating a Rule（类与继承）、41 Configuration settings |
| 06 Circumstancing Case processing、07/08 Circumstancing Challenge | 19 Completing work on time（SLA 例子）、21 Sending emails（Correspondence）、27 Creating a Rule 5.3（Rule resolution 入门）、32 Decision tables 4.2（Show conflicts） |
| 09 Rule resolution | 27 Creating a Rule 第 5 节（模式 / 定向继承，5.3 预告了本模块）、2.3（Ruleset stack） |
| 02 Application versioning、03 Skimming a Ruleset | 27 Creating a Rule 第 2 节（Ruleset 与版本号）、23 Team application development 2.3（分支） |

## 使用方法

1. 用户给出 module 或 challenge 链接后，抓到英文名，在本表中查到编号。同名时按类型区分。用户只给编号时，用本表的 Academy 链接抓取。
2. 文件名 = `编号.名称连字符化.html`，写到 `senior-system-architect-v8/` 目录；Challenge 若与某 Module 同名则加 `-Challenge` 后缀。
3. 生成完成后，把"已生成"列填上文件名，并同步更新本目录 `index.html` 和根目录 `index.html` 的已生成计数。
4. 名称在表中找不到（路线页更新了，或用户学的是别的路线）：用 Glob 看目录里最大编号加一，并告知用户。
5. 在"下一步"一节里，按本表写出"上一项 / 下一项"是什么，即使那一项的页面还没生成或被跳过；嵌套 Mission 的最后一项，下一步指向下一个 Mission 的第一项。
