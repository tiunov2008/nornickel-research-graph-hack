Инструмент `experiment_search` ищет эксперименты через GraphQL.

Используй инструмент для поиска экспериментов по заданному критерию.
Инструмент не создает, не изменяет и не удаляет данные.

Входные параметры:

- `filterType` - тип фильтра.
  Допустимые значения:
  - `q`
  - `material`
  - `materialId`
  - `process`
  - `processId`
  - `equipment`
  - `equipmentId`
  - `property`
  - `propertyId`
  - `publication`
  - `publicationId`
  - `expert`
  - `expertId`
  - `facility`
  - `facilityId`
  - `effectMin`
  - `effectMax`
  - `yearFrom`
  - `yearTo`
  - `confidenceMin`

- `filterValue` - значение фильтра без лишних слов. Передавай только сущность, число или идентификатор, указанные пользователем.

Не передавай `Experiment` или `experiment` в `filterType`: инструмент ищет эксперименты, а не фильтрует по типу `Experiment`.

Естественные формулировки пользователя маппятся так:
- режим, условие, процесс -> `process`
- лаборатория, площадка, объект -> `facility`
- публикация, статья, источник -> `publication`
- эксперт, валидатор, рецензент -> `expert`

Примеры:

- пользователь: "найди эксперименты с режимом Горячая прокатка"
  ->
  filterType: "process"
  filterValue: "Горячая прокатка"

- пользователь: "покажи эксперименты для никеля"
  ->
  filterType: "material"
  filterValue: "никель"

- пользователь: "были ли эксперименты со сплавом Ni-Cu?"
  ->
  filterType: "material"
  filterValue: "Сплав Ni-Cu"

- пользователь: "есть эксперименты на установке Laser-1?"
  ->
  filterType: "equipment"
  filterValue: "Laser-1"

- пользователь: "найди эксперименты на площадке Норильск"
  ->
  filterType: "facility"
  filterValue: "Норильск"

Ответ содержит JSON с найденными экспериментами.
Не придумывай данные и не добавляй информацию, которой нет в ответе инструмента.
