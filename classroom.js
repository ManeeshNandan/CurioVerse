/* Classroom resources: no student records, accounts or curriculum accreditation. */
(function(root){'use strict';
const plans={
gravity:['Compare gravitational acceleration','Choose Earth and the Moon at the same drop height.','Which ball takes longer to land? Record both fall times.','Gravity is weaker on the Moon.'],
orbit:['Relate distance to orbital period','Keep star mass fixed. Compare two orbit distances.','Which orbit takes longer? What happens to speed?','A farther circular orbit is slower and has a longer period.'],
circuit:['Explain current in a simple circuit','Keep resistance fixed. Close the switch and change voltage.','Record current at two voltages. What happens when the switch opens?','Higher voltage produces more current at fixed resistance; opening the switch stops current.'],
light:['Predict additive color mixtures','Start with red light. Add green and then blue.','Record the colors of red plus green and all three at full intensity.','Red plus green produces yellow; full red, green and blue produce white.'],
magnet:['Distinguish attraction and repulsion','Compare matching and opposite poles at the same distance.','What changes when the magnets move closer?','Opposite poles attract, like poles repel, and closer magnets generally interact more strongly.'],
nature:['Identify a limiting resource','Keep light high and compare low and high water settings.','Why does more light not fix a water shortage in the model?','Water can be the limiting resource.'],
volcano:['Explore magma and trapped gas qualitatively','Compare runny and sticky magma at the same gas setting.','Which combination produces the higher model explosiveness?','Sticky magma and trapped gas can contribute to more explosive eruptions; this is not a forecast.'],
weather:['Explain condensation','Hold starting temperature fixed and compare two humidity settings.','How much cooling is needed to form cloud droplets in each case?','Moister air generally reaches its dew point with less cooling.'],
water:['Trace water through a cycle','Run the model with sunlight and then with no sunlight.','Where is water stored? Does the total amount change?','Water moves between stores while the model total is conserved.'],
quake:['Compare seismic wave travel times','Change station distance while keeping magnitude fixed.','Which wave arrives first? How does the gap change?','P waves arrive before S waves; the time gap grows with distance in the model.'],
ocean:['Relate depth to light and pressure','Compare shallow and deep settings at fixed water clarity.','Record pressure and available light for both depths.','Pressure increases while available light decreases with depth.'],
heart:['Calculate fictional cardiac output','Hold model volume per beat fixed and compare two model rates.','How does blood pumped per minute change?','Output equals beats per minute multiplied by volume per beat. These are not personal health targets.'],
lungs:['Distinguish total ventilation and gas-exchange ventilation','Hold model breathing rate fixed and compare two breath volumes.','Why is gas-exchange ventilation lower than total ventilation?','Some air remains in conducting airways; this is a fictional model, not breathing guidance.'],
chemistry:['Classify virtual solutions using pH','Compare pH 3, 7 and 11 on the virtual indicator.','Label each acidic, neutral or basic.','3 is acidic, 7 approximately neutral at room temperature, and 11 basic. No actual chemical mixing.'],
sound:['Relate frequency to wavelength','Keep the medium fixed and compare two frequencies.','What happens to wavelength as frequency rises?','At constant wave speed, increasing frequency decreases wavelength.'],
digestion:['Sequence digestive organs','Move through each organ in the model.','Write the order and identify where most nutrient absorption occurs.','Mouth, esophagus, stomach, small intestine, large intestine; most nutrients are absorbed in the small intestine.'],
butterfly:['Describe complete metamorphosis','Explore each of the four stages.','Draw the life cycle in order and show how it repeats.','Egg, caterpillar, chrysalis, adult; adults can lay eggs.'],
rocket:['Relate virtual mass and acceleration','Keep model thrust fixed and compare two total masses.','Which model accelerates more?','At fixed thrust, greater mass produces lower acceleration; this is not a physical rocket design.'],
projectile:['Compare ideal ball trajectories','Keep speed and gravity fixed and compare angles.','Which angle gives the longest ideal horizontal range?','At equal launch and landing heights without drag, 45 degrees maximizes range.'],
gears:['Explain ideal gear speed ratios','Hold driving speed fixed and compare different driven tooth counts.','Which driven gear rotates faster?','Fewer driven teeth mean a higher driven speed.'],
pendulum:['Relate length to oscillation period','Keep gravity fixed and compare two string lengths.','Which pendulum has the longer period?','A longer string increases small-angle period.'],
bridge:['Explain ideal support reactions','Move the same model load from the center toward one end.','Which support takes more load?','The closer support carries more load; total reactions equal the load.'],
balance:['Compare turning effects','Try different weights at different distances from the pivot.','Find equal mass-distance products.','Equal opposing moments balance the model beam.'],
collision:['Compare momentum and kinetic energy','Keep masses and speed fixed and change bounciness.','Which quantity is conserved? Which can change?','Momentum is conserved; kinetic energy can decrease in an inelastic collision.']
};
const paths=[
{id:'first',title:'First discoveries',age:'7–9',minutes:45,ids:['gravity','light','magnet','nature','butterfly'],goal:'Observe, describe and compare visible changes.'},
{id:'planet',title:'Our changing planet',age:'9–12',minutes:60,ids:['weather','water','volcano','quake','ocean'],goal:'Explain processes on Earth with simple models.'},
{id:'living',title:'Living things',age:'9–12',minutes:60,ids:['nature','butterfly','digestion','heart','lungs'],goal:'Identify life processes and how organs work together.'},
{id:'machines',title:'Young engineer',age:'10–12',minutes:75,ids:['gears','balance','bridge','pendulum','collision'],goal:'Use evidence to compare forces, motion and energy.'},
{id:'space',title:'Space and waves',age:'10–12',minutes:60,ids:['orbit','rocket','projectile','sound','circuit','chemistry'],goal:'Explore cause and effect using quantities and units.'}
];
const glossary=[
['Acceleration','Change in velocity per unit time.','gravity'],['Amplitude','Maximum size of a vibration from its resting position.','sound'],['Atmosphere','A layer of gases around a planet; also a unit of pressure.','ocean'],['Cardiac output','Volume of blood pumped per minute in the model.','heart'],['Condensation','Change from gas to liquid.','weather'],['Current','Rate of flow of electric charge.','circuit'],['Dew point','Temperature at which moist air reaches saturation under the model assumptions.','weather'],['Energy','A quantity that can be transferred or transformed.','collision'],['Evaporation','Change of liquid into vapor at its surface.','water'],['Force','A push or pull.','rocket'],['Frequency','Number of cycles each second.','sound'],['Gravity','Attraction between masses.','gravity'],['Humidity','Amount of water vapor in air, expressed in several ways.','weather'],['Kinetic energy','Energy associated with motion.','collision'],['Mass','A measure of inertia.','balance'],['Metamorphosis','A major change in body form during development.','butterfly'],['Momentum','Mass multiplied by velocity.','collision'],['Orbit','Path of an object around another body.','orbit'],['Period','Time for one complete repeating cycle.','pendulum'],['pH','A logarithmic measure related to hydrogen ion activity.','chemistry'],['Photosynthesis','Process by which plants use light energy to make sugars.','nature'],['Pressure','Force per unit area.','ocean'],['Resistance','Opposition to electric current in a circuit.','circuit'],['Seismic wave','A wave carrying energy through Earth.','quake'],['Torque','Turning effect of a force about a pivot.','balance'],['Velocity','Speed in a particular direction.','projectile'],['Viscosity','Resistance of a fluid to flow.','volcano'],['Voltage','Electric potential difference between two points.','circuit'],['Wavelength','Distance between matching points of successive waves.','sound'],['Gear ratio','Relationship between gear speeds or tooth counts; convention matters.','gears']
];
const extra={
gravity:['From the same height in this model, does a heavier ball fall faster?',['Yes','No, mass does not change ideal free fall','Only on Earth'],1,'Without air resistance, acceleration does not depend on ball mass.'],
orbit:['At the same distance, a more massive star produces which circular orbit speed?',['Higher','Lower','Always zero'],0,'The circular orbit speed increases with central mass.'],
circuit:['At fixed voltage, increasing resistance makes current…',['Higher','Unchanged','Lower'],2,'Ohm’s law gives current as voltage divided by resistance.'],
light:['Which mixture gives white light on the RGB screen?',['Red only','All three at full intensity','Green and blue only'],1,'Full red, green and blue combine to make white.'],
magnet:['Two north poles facing each other do what?',['Repel','Attract','Lose all magnetism'],0,'Like poles repel in the model.'],
nature:['What does a plant use light energy for?',['Moving its roots','Making sugars by photosynthesis','Creating water from nothing'],1,'Photosynthesis uses light energy to help make sugars.'],
volcano:['Does the model predict a real eruption date?',['Yes','Only at night','No'],2,'It is a qualitative teaching model, not a real volcano forecast.'],
weather:['Cloud droplets are mainly what?',['Tiny liquid water droplets or ice crystals','Sand grains only','Invisible dry air'],0,'Clouds contain tiny water droplets and/or ice crystals.'],
water:['In the closed model, what happens to total water?',['It vanishes','It stays constant','It doubles daily'],1,'Water is conserved as it moves between stores.'],
quake:['With fixed wave speeds, a farther station has what arrival gap?',['Smaller','Always zero','Larger'],2,'The slower S wave falls further behind as distance increases.'],
ocean:['At the surface, the absolute pressure model starts near…',['1 atmosphere','0 atmospheres','100 atmospheres'],0,'Air pressure acts on the surface.'],
heart:['If model rate doubles at fixed volume per beat, output…',['Halves','Doubles','Stays unchanged'],1,'Cardiac output is rate times volume per beat.'],
lungs:['Why is gas-exchange ventilation lower than total ventilation in this model?',['Gravity removes oxygen','The lungs are solid','Some air stays in conducting airways'],2,'Dead space does not participate directly in gas exchange.'],
chemistry:['How much does ideal hydrogen ion activity change per pH unit?',['Tenfold','Twofold','Not at all'],0,'pH is a logarithmic scale.'],
sound:['At fixed frequency, a faster wave speed means…',['Shorter wavelength','Longer wavelength','No wavelength'],1,'Wavelength equals speed divided by frequency.'],
digestion:['Which organ comes immediately after the stomach in the model?',['Mouth','Large intestine','Small intestine'],2,'Food passes from the stomach into the small intestine.'],
butterfly:['Which stage can lay eggs?',['Adult butterfly','Chrysalis','Egg'],0,'Adult butterflies reproduce and females can lay eggs.'],
rocket:['What must upward thrust exceed for ideal liftoff?',['Color','Weight','Time'],1,'Upward thrust must exceed weight for positive upward acceleration.'],
projectile:['At equal heights without drag, what angle maximizes range at fixed speed?',['10 degrees','90 degrees','45 degrees'],2,'The ideal range is proportional to sine of twice the launch angle.'],
gears:['Meshed external gears rotate in…',['Opposite directions','The same direction','No direction'],0,'Their contacting teeth move together, making rotations opposite.'],
pendulum:['At fixed length, weaker gravity makes period…',['Shorter','Longer','Zero'],1,'The small-angle period increases when gravity decreases.'],
bridge:['What equals the applied load in the ideal model?',['Left reaction only','Right reaction only','Sum of both reactions'],2,'Vertical forces balance in static equilibrium.'],
balance:['Which quantities determine the turning effect in the model?',['Mass and distance from pivot','Color and temperature','Mass only'],0,'At equal gravity, torque is proportional to mass times distance.'],
collision:['In an ideal perfectly elastic collision, what is also conserved?',['Each cart’s speed','Total kinetic energy','Each cart’s momentum'],1,'A perfectly elastic isolated collision conserves total kinetic energy and momentum.']
};
function plan(id){return Object.hasOwn(plans,id)?plans[id]:null}
function question(id){return Object.hasOwn(extra,id)?extra[id]:null}
function pathProgress(p,missions,quizzes){return {done:p.ids.filter(id=>missions.has(id)&&quizzes.has(id)).length,total:p.ids.length}}
function searchGlossary(term){const q=String(term).trim().toLowerCase();return glossary.filter(row=>(row[0]+' '+row[1]).toLowerCase().includes(q))}
const api={plans,paths,glossary,extra,plan,question,pathProgress,searchGlossary};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CurioClassroom=api;
})(globalThis);
