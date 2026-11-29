# ЛР-12. Вимірювання

Дата: 29.11.2026. React 19, StrictMode. Відмічено «Флет вайт» у №43, потім окремо відкрито «Деталі» цього замовлення.

Метод: автоматизовані лічильники викликів компонентів у тестовому Vite-сервері, без зміни production-коду. Проміжні розміщення стану §4.4 і §4.5 відтворені тимчасово; §4.6 перевірено на кінцевому коді. Це вимірювання рендерів, але не ручний запис у React DevTools Profiler, який зазначений у методичці. Для буквального виконання цього пункту слід повторити описані дії у Profiler. StrictMode подвоює виклики; у таблиці наведено лише факт рендеру.

## Які компоненти рендеряться, коли бариста відмічає напій

| Компонент      | Після §4.4 | Після §4.5 |
| -------------- | ---------- | ---------- |
| App            | так        | ні         |
| QueueProvider  | —          | так        |
| OrderComposer  | так        | ні         |
| HistoryButtons | так        | так        |
| OrderDetails   | так        | так        |
| OrderBoard     | так        | так        |
| OrderColumn    | так        | так        |
| OrderCard      | так        | так        |

## Які компоненти рендеряться, коли бариста відкриває «Деталі»

| Компонент      | Після §4.5 | Після §4.6 |
| -------------- | ---------- | ---------- |
| App            | так        | ні         |
| QueueProvider  | так        | ні         |
| QueuePanel     | —          | так        |
| OrderComposer  | так        | ні         |
| HistoryButtons | так        | так        |
| OrderDetails   | так        | так        |
| OrderBoard     | так        | так        |
| OrderColumn    | так        | так        |
| OrderCard      | так        | так        |

## Потік даних до змін

```mermaid
flowchart TD
  A[App: history та openedId] -->|onPlace| C[OrderComposer: draft]
  A -->|queue, dispatch, onOpen| B[OrderBoard]
  B -->|orders, dispatch, onOpen| K[OrderColumn]
  K -->|order, dispatch, onOpen| O[OrderCard]
  A -->|order, dispatch, onClose| D[OrderDetails]
  A -->|canUndo, canRedo, callbacks| H[HistoryButtons]
```

## Потік даних після змін

```mermaid
flowchart TD
  A[App: композиція без стану] -. children .-> S[StopListProvider: stopped]
  S -. children .-> P[QueueProvider: history]
  P -. children .-> C[OrderComposer: draft]
  P -. children .-> Q[QueuePanel: openedId]
  Q --> B[OrderBoard]
  B -->|children: готові картки| K[OrderColumn]
  K -. children .-> O[OrderCard]
  Q -->|order, onClose| D[OrderDetails]
  Q --> H[HistoryButtons]
  P ==>|QueueContext| B
  P ==>|QueueContext| Q
  P ==>|QueueContext| H
  P ==>|QueueDispatchContext| C
  P ==>|QueueDispatchContext| O
  P ==>|QueueDispatchContext| H
  P ==>|QueueDispatchContext| R[RenameForm]
  D --> R
  S ==>|StopListContext| C
  S ==>|StopListContext| O
  S ==>|StopListContext| L[StopList → StopListPanel]
```

Провайдер отримує готові children, тому оновлення його стану не викликає автоматично всі дочірні компоненти. Оновлюються споживачі зміненого контексту та компоненти, які вони створюють. Dispatch стабільний і винесений в окремий контекст. Локальний openedId не входить до undo/redo.
