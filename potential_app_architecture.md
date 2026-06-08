# Web Application Engineering Prompt for Antigravity Agent
## Target: System Architecture, Data State, and UI Component Mapping

---

## 1. System Objective
Build an interactive single-page academic dashboard that maps out the "Global-Local Nexus" under China's Double First-Class Initiative. The application must visually translate the tension between internationalization and local standpoints using comparative charts, chronological interactive timelines, and structured policy case studies.

## 2. Core Application Layout (Vertical Stack)
1. **Header Component:** Minimalist title area featuring the core thematic question: *How do elite universities balance global standard metrics with national strategic utility?*
2. **Interactive Timeline Node:** Houses the evolution of Chinese Higher Education Strategy (Projects 211, 985, DFC Phase 1, DFC Phase 2/3).
3. **Comparative Data Matrix:** An interactive toggle interface allowing users to switch between the structural parameters of the US Higher Education System and the Chinese DFC System.
4. **The "Glonacal" Friction Simulator:** An interactive component where users can toggle independent variables (State Policy Pressure, Weight of Global Rankings, Focus on STEM vs. HSS) to see simulated dependent outputs (Faculty Stress Levels, Local Economic Impact, Global Rank Shift).
5. **Case Study Drawer:** An expandable component exploring the dual-nature infrastructure of Zhejiang University (ZJU).

## 3. Component Architecture Specs for the Coding Agent

### Component A: Interactive Timeline
* *Data Fields:* Year, Project Name, Investment Type, Core Strategic Metric, System Weakness.
* *State Management:* Active node selection triggers a details display area rendering the core historical shift.

### Component B: US vs. China System Matrix
* *Data State:* Columns mapped to `System Architecture`, `Funding Engine`, `Strategic Pro`, `Systemic Con`.
* *Feature:* Simple multi-tab toggle filter allowing clean view switching without layout shifts.

### Component C: The Glonacal Friction Simulator (Interactive Sandbox)
* *Objective:* Let the user balance the variables of the DFC policy paradox.
* *Inputs:*
  * Slider 1: `Global Metric Alignment` (0 - 100)
  * Slider 2: `Local Strategic Priority` (0 - 100)
* *Calculated Output Behaviors to Program:*
  * If `Global Metric Alignment` > 80 and `Local Strategic Priority` < 30: Trigger warning state: *High Risk of Administrative Alienation from Domestic Needs (Anti-Five Onlys Violation).*
  * If `Local Strategic Priority` > 80 and `Global Metric Alignment` < 30: Trigger warning state: *Risk of Decreased Global Discourse Impact and International Talent Attrition.*
  * Target Optimal Zone: A calculated balance factor highlighting the *Selective Internationalization Corridor*.

### Component D: ZJU Case Study Explorer
* *Visual Design:* Split container mapping out the two contrasting campus environments:
  * Section 1: Haining International Campus (Transnational Joint Ventures, Western Curriculums, English Instruction).
  * Section 2: Hangzhou Main Campus (Regional Tech Transfer Hubs, Local Strategic Laboratories, Marxist Social Science Frameworks).
