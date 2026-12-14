export type PopulationRecord = {
  community: string;
  district: string;
  population: number;
  population_year: number;
  source: string;
  updated_at: string;
};

const DEFAULT_SOURCE = "Паспортизація територіальних громад (наданий файл naselennya_gromad_ternopilska_oblast_2022.xlsx; дата стану у файлі не зазначена)";

export const DEFAULT_POPULATION: PopulationRecord[] = [
  {
    "community": "Кременецька",
    "district": "Кременецький",
    "population": 42064,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Шумська",
    "district": "Кременецький",
    "population": 24763,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Лановецька",
    "district": "Кременецький",
    "population": 21710,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Почаївська",
    "district": "Кременецький",
    "population": 17883,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Вишнівецька",
    "district": "Кременецький",
    "population": 17469,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Борсуківська",
    "district": "Кременецький",
    "population": 6310,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Великодедеркальська",
    "district": "Кременецький",
    "population": 6304,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Лопушненська",
    "district": "Кременецький",
    "population": 5172,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Тернопільська",
    "district": "Тернопільський",
    "population": 226594,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Збаразька",
    "district": "Тернопільський",
    "population": 38915,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Теребовлянська",
    "district": "Тернопільський",
    "population": 30594,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Бережанська",
    "district": "Тернопільський",
    "population": 26592,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Козівська",
    "district": "Тернопільський",
    "population": 25053,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Великоберезовицька",
    "district": "Тернопільський",
    "population": 23174,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Зборівська",
    "district": "Тернопільський",
    "population": 19262,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Підволочиська",
    "district": "Тернопільський",
    "population": 18538,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Микулинецька",
    "district": "Тернопільський",
    "population": 17170,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Підгаєцька",
    "district": "Тернопільський",
    "population": 16483,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Скалатська",
    "district": "Тернопільський",
    "population": 13345,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Байковецька",
    "district": "Тернопільський",
    "population": 12030,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Великогаївська",
    "district": "Тернопільський",
    "population": 11286,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Білецька",
    "district": "Тернопільський",
    "population": 10875,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Залозецька",
    "district": "Тернопільський",
    "population": 10573,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Скориківська",
    "district": "Тернопільський",
    "population": 8220,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Золотниківська",
    "district": "Тернопільський",
    "population": 7601,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Підгороднянська",
    "district": "Тернопільський",
    "population": 7346,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Озернянська",
    "district": "Тернопільський",
    "population": 7073,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Нараївська",
    "district": "Тернопільський",
    "population": 6747,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Саранчуківська",
    "district": "Тернопільський",
    "population": 6395,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Великобірківська",
    "district": "Тернопільський",
    "population": 5985,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Козлівська",
    "district": "Тернопільський",
    "population": 4404,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Іванівська",
    "district": "Тернопільський",
    "population": 4078,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Купчинецька",
    "district": "Тернопільський",
    "population": 3809,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Бучацька",
    "district": "Чортківський",
    "population": 37886,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Чортківська",
    "district": "Чортківський",
    "population": 36632,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Борщівська",
    "district": "Чортківський",
    "population": 29146,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Заліщицька",
    "district": "Чортківський",
    "population": 26994,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Монастириська",
    "district": "Чортківський",
    "population": 19357,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Товстенська",
    "district": "Чортківський",
    "population": 18343,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Мельнице-Подільська",
    "district": "Чортківський",
    "population": 16551,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Гусятинська",
    "district": "Чортківський",
    "population": 15576,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Золотопотіцька",
    "district": "Чортківський",
    "population": 15172,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Хоростківська",
    "district": "Чортківський",
    "population": 13695,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Копичинецька",
    "district": "Чортківський",
    "population": 13150,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Білобожницька",
    "district": "Чортківський",
    "population": 10818,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Скала-Подільська",
    "district": "Чортківський",
    "population": 10238,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Гримайлівська",
    "district": "Чортківський",
    "population": 9490,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Трибухівська",
    "district": "Чортківський",
    "population": 8750,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Нагірянська",
    "district": "Чортківський",
    "population": 8613,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Васильковецька",
    "district": "Чортківський",
    "population": 8070,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Заводська",
    "district": "Чортківський",
    "population": 6852,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Колиндянська",
    "district": "Чортківський",
    "population": 6593,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Коропецька",
    "district": "Чортківський",
    "population": 6006,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Іване-Пустенська",
    "district": "Чортківський",
    "population": 4831,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  },
  {
    "community": "Більче-Золотецька",
    "district": "Чортківський",
    "population": 3982,
    "population_year": 2022,
    "source": "Паспортизація територіальних громад (наданий файл; дата стану не зазначена)",
    "updated_at": ""
  }
];
