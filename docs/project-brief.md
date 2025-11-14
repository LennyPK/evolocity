# Background

## EVolocity

EVolocity is a STEM program targeted at intermediate and high-school-aged students, where students are tasked with designing, building, and racing an electric vehicle over the course of a year. The program is run nationwide and is primarily delivered through teachers in schools. EVolocity indicates the program guidelines and provides support throughout the year by way of workshops, events, and mentorship, often with the aid of industry partners. At the end of the year, all teams are invited to attend Regional Finals, aka Race Day, where they compete in a series of dynamic and static events that judge teams and their vehicles on design, manufacture, vehicle agility, speed, and energy efficiency, and their vehicle’s ability to endure continuous driving. It is a challenging project that requires a diverse set of skills, and is often a student's first introduction to hands-on engineering. It is EVolocity’s goal to provide unique opportunities to New Zealand’s rangitahi and develop the next generation of engineers.

## The University of Auckland

The University of Auckland has played a key role in the growth and development of the EVolocity program. Each year, UoA hosts workshops for EVolocity students and provides access to facilities and expertise that aid in the students' learning and growth through the program. The University of Auckland has been in close collaboration with EVolocity for several years and has developed hardware, firmware, and tutorials for EVolocity students. The University of Auckland is also a key financial sponsor of EVolocity.

## Problem - Data Collection

### Overview

An energy monitor called the EVolocity Control Unit (ECU) is used to score the efficiency of each vehicle. At the end of the race, vehicles are held in parc ferme until all of the data has been retrieved. This is currently done manually by physically plugging into each energy monitor with a USB-C cable. An automated, wireless system could speed up this process and help the event to run more efficiently.

The energy monitor provides a USB CDC ACM interface over the USB C port. A UART header including 5V supply is also available. Power can also be taken from the main vehicle battery (~16-60VDC).

The energy monitors provide the following information:

- Configuration
  - ECU serial number (unsigned integer)
  - Team number (unsigned integer)
  - Vehicle class (standard (350W) or open (2kW))
  - Vehicle type (bike or kart)
- Status
  - Flash memory usage
  - Internal temperature
  - Voltage
  - Current
- Energy Frame
  - Timestamp
  - Average Voltage
  - Average Current
  - Energy (since last Energy Frame was produced)

## Requirements

The solution must meet the following requirements:

- User interface
  - Control each data collection module
  - Configure ECUs
  - Graph and store energy frame data
- Wireless connection
- Minimum 10m range
- Self-restoring/disconnect tolerant
- 128kB/s or greater speed
- Compliant to NZ regulations (preferably utilising NZ ISM bands if not Bluetooth or WiFi).
