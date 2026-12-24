// The commentary script. {n} is a driver's name: bots are pre-recorded, players are spoken live
// by the voice model. `lead` calls the action, `pundit` explains it.
export const NAMED = {
  start: ['{n} gets a brilliant start!'],
  leader: ['{n} takes the lead!', 'And it is {n} who leads the race!'],
  pass: ['{n} goes through!', '{n}, down the inside, and makes it stick!', 'Brilliant move from {n}!'],
  dive: ['{n} dives down the inside!', 'Late on the brakes, {n}!'],
  lost: ['{n} loses a place.'],
  off: ['{n} goes off the line!', '{n} is off the road!'],
  lock: ['{n} locks the front wheels!'],
  spin: ['{n} is in trouble!'],
  contact: ['Contact! {n} is involved!'],
  pit: ['{n} is into the pits.', 'In comes {n} for new tyres.'],
  out: ['{n} is back out on fresh tyres.'],
  worn: ['The tyres are gone for {n}.'],
  penalty: ['{n} gets a five second penalty.'],
  limits: ['{n} is on a warning for track limits.'],
  fastest: ['Fastest lap of the race, {n}!'],
  last: ['Last lap for {n}.'],
  win: ['{n} wins the race!', '{n} takes the chequered flag!'],
  podium: ['{n} is on the podium!'],
  practice: ['{n} is out on track.'],
};
export const LEAD = {
  hello: ['Welcome to Chalk G P. The grid is set.', 'Engines are running. We are nearly ready.'],
  go: ["It's lights out, and away we go!", 'Go, go, go! And we are racing!'],
  side: ['Side by side into the corner!', 'They are wheel to wheel!', 'They are nose to tail!'],
  wow: ['What a move!', 'Oh, that is sensational!'],
  final: ['This is the final lap!', 'One lap to go!'],
  flag: ['And there is the chequered flag!'],
  contact: ['Contact! There is contact!'],
  green: ['The pit lane is open. Practice is under way.'],
};
export const PUNDIT = {
  start: ['Watch the run down to turn one. Everybody wants the same piece of road.', 'Cold tyres here. Be careful with that first corner.'],
  pass: ['Braked later, hit the apex, job done. Textbook.', 'That was set up two corners ago. Lovely to watch.', 'You leave the door open, somebody walks through it.'],
  dive: ['That was late. Very late. But it is a move.', 'That came from a long way back. Brave.'],
  off: ['Too much speed on the way in. Simply ran out of road.', 'Once you are on the dirt, there is no grip at all.'],
  lock: ['Lock the fronts and you go straight on. You have to come off the brake.'],
  contact: ['The stewards will want to look at that.', 'Not enough room for two cars there.'],
  penalty: ['Five seconds. That could cost two or three places.', 'I think that is fair. The other car had nowhere to go.'],
  limits: ['The white line is the white line. Everyone gets the same rule.'],
  pit: ['Fresh rubber now. Watch how much quicker that car is through the corners.', 'You lose the time now, and you get it back later. That is the gamble.'],
  worn: ['Look at the car sliding. Those tyres are finished.', 'Time to stop. The grip has fallen off a cliff.'],
  close: ['The gap is under a second. That is striking distance.', 'In the tow now. This is the moment.'],
  final: ['Everything you have left, you use it now.'],
  win: ['Controlled from start to finish. Well driven.', 'That is how you win a race. No mistakes when it mattered.'],
  quiet: ['The leaders are managing their tyres. The race is won in the last few laps.', 'It is all about the exits here. Get on the power early.', 'Smooth hands, clean lines. That is where the lap time is.', 'Look how much downforce these cars have in the fast corners.', 'Save the battery for the straight. That is where you want it.'],
  practice: ['No pressure here. Find your braking points, then build up.', 'Try a different tyre. Learn what each one does.'],
};
export const BOT_NAMES = ['Okafor', 'Lindqvist', 'Moreau', 'Tanaka', 'Haddad', 'Pires', 'Novak', 'Baines', 'Iyer', 'Duval'];
export const PITCH = 1.05;   // both booths are played back a touch fast and high, as if on their feet
