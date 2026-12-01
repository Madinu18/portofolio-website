export const skillGroups = [
  {
    title: "Languages",
    items: [
      { name: "C", src: "/img/brands/c.svg", color: "#A8B9CC" },
      { name: "C++", src: "/img/brands/cplusplus.svg", color: "#00599C" },
      { name: "Python", src: "/img/python.png", color: "#3776AB" },
      { name: "JavaScript", src: "/img/javascript.png", color: "#F7DF1E" },
      { name: "HTML5", src: "/img/html.png", color: "#E34F26" },
      { name: "CSS3", src: "/img/css.png", color: "#1572B6" },
    ],
  },
  {
    title: "Embedded & IoT",
    items: [
      { name: "Arduino", src: "/img/arduino.png", color: "#00979D" },
      { name: "BeagleBone", src: "/img/brands/beagle.svg", color: "#C9A66B" },
      { name: "PlatformIO", src: "/img/brands/platformio.svg", color: "#FF7F00" },
    ],
  },
  {
    title: "Web & Backend",
    items: [
      { name: "React", src: "/img/brands/react.svg", color: "#61DAFB" },
      { name: "NestJS", src: "/img/brands/nestjs.svg", color: "#E0234E" },
      { name: ".NET", src: "/img/brands/dotnet.svg", color: "#512BD4" },
    ],
  },
  {
    title: "Cloud & Operations",
    items: [
      { name: "AWS", src: "/img/brands/amazonwebservices.svg", color: "#FF9900" },
      { name: "Google Cloud", src: "/img/google-cloud.png", color: "#4285F4" },
      { name: "Linux", src: "/img/brands/linux.svg", color: "#FCC624" },
      { name: "Sysadmin", src: "/img/brands/gnubash.svg", color: "#4EAA25" },
    ],
  },
  {
    title: "Mobile",
    items: [{ name: "Flutter", src: "/img/brands/flutter.svg", color: "#02569B" }],
  },
];

export const allSkills = skillGroups.flatMap((group) => group.items);
