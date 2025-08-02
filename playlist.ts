class Songs{
    title: string
    duration: number 
    artiste: string 
    nextSong: Songs | null
    prevSong: Songs | null
    status: boolean             // tells if a song is playing or not

    constructor(name: string, duration: number, artiste: string){
        this.artiste = artiste
        this.duration = duration
        this.title = name
        this.nextSong = null;
        this.prevSong = null;
        this.status = false
    }
    
}

class Playlist{
    song: Songs | null          // my head 
    numberOfSongs: number 
    totalDuration: number

    constructor() {
    this.song = null;
    this.numberOfSongs = 0;
    this.totalDuration = 0;
    }

    playSong(song: Songs){
        song.status = true
        console.log(`Now playing ${song.title} by ${song.artiste}`)
    }

    // stops or pauses a song
    stopSong(song: Songs){
        song.status = false
        console.log(`${song.title} has stopped playing`)
    }

    // implementing using circular doubly linked list
    // adds new songs to the playlist
    // an instance of a song is added as a parameter, it's either created as variable and passed, or created upon passing
    addSong(newSong: Songs){
        // adding to an empty playlist
        if(!this.song){
            this.song = newSong
            this.song.nextSong = this.song
            this.song.prevSong = newSong

            this.numberOfSongs = 1
            this.totalDuration += newSong.duration
            console.log(`${newSong.title} to playlist.`)
            console.log(`Number of songs playlist: ${this.numberOfSongs}`)
            console.log(`Duration of playlist: ${this.totalDuration}`)
            return;
        }


        // adding to the end of the list
        let currentSong = this.song
        while(currentSong.nextSong !== this.song){
            currentSong = currentSong.nextSong!
        }
        
        currentSong.nextSong = newSong
        newSong.prevSong = currentSong
        newSong.nextSong = this.song
        this.song.prevSong = newSong

        this.numberOfSongs++
        this.totalDuration += newSong.duration
        console.log(`${newSong.title} added to playlist.`)
        console.log(`Number of songs playlist: ${this.numberOfSongs}`)
        console.log(`Duration of playlist: ${this.totalDuration}`)
    }

    // base case: the playlist is empty
    // : we're deleting the only element in the list
    // : we're deleting the head element
    // : we're deleting any random element in the playlist
    removeSong(songToRemove: string){

        if (!this.song) {
            console.log("Playlist is empty, add songs first.");
            return;
        }

        let current = this.song;
        let found = false;

        do {
            if (current.title === songToRemove) {
                found = true;
                break;
            }
            current = current.nextSong!;
        } while (current !== this.song);

        if (!found) {
            console.log(`Song "${songToRemove}" not found in playlist.`);
            return;
        }

        this.totalDuration -= current.duration;

        // if there is only one song in my playlist 
        if (this.numberOfSongs === 1) {
            this.song = null;
        } else {
            current.prevSong!.nextSong = current.nextSong;
            current.nextSong!.prevSong = current.prevSong;

            if (current === this.song) {
                this.song = current.nextSong;
            }
        }

        this.numberOfSongs--;
        console.log(`"${songToRemove}" has been removed from the playlist.`);
        console.log(`Number of songs in playlist: ${this.numberOfSongs}`);
        console.log(`Duration of playlist: ${this.totalDuration}`);

        return;
    }

    playNext(){
        // make current = current.next
        let currentSong = this.song
        if(!currentSong) return
        currentSong!.status = false
        currentSong = currentSong!.nextSong
        currentSong!.status = true
        console.log(`Now playing ${this.song!.title} by ${this.song!.artiste}`);
    }

    playPrev(){
        // make current = current.prev
        let currentSong = this.song
        if (!currentSong) return
        currentSong!.status = false
        currentSong = currentSong!.prevSong
        currentSong!.status = true
        console.log(`Now playing ${this.song!.title} by ${this.song!.artiste}`);
    }

    shufflePlaylist(){
        // covert into an array, shuffle, then rebuild
        const songs : Songs [] = []
        let current = this.song

        do {
            songs.push( current! )
            current = current!.nextSong
        } while ( current !== this.song )

        songs.forEach(song => {
            song.nextSong = null;
            song.prevSong = null;
        });
   // sorts the songs in the array by producing a negative , positive and 0(rare case) number between -0.5 and +0.5 
   // if positive a song comes before another if negative a song comes after another 
        songs.sort(() => Math.random() - 0.5)
        this.song = null
        songs.forEach( Song => this.addSong(Song))
         console.log("Playlist shuffled.");
    }

    unloopPlaylist(){
        // delete the pointer between head and tail
        let currentSong = this.song!
        while(currentSong.nextSong !== this.song){
            currentSong = currentSong.nextSong!
        }
        
        currentSong.nextSong = null
        this.song!.prevSong = null
    }

    // loops the playlist after it's been unlooped
    loopplaylist(){
        // fix the pointers again
        let currentSong = this.song!
        while(currentSong.nextSong !== this.song){
            currentSong = currentSong.nextSong!
        }
        
        currentSong.nextSong = this.song
        this.song!.prevSong = currentSong
    }
}