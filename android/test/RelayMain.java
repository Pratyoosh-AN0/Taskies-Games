import com.chalkgp.host.Relay;
import java.io.*;
/** Runs the Android app's server on a PC: java RelayMain <publicDir> <port> */
public class RelayMain { public static void main(final String[] a) throws Exception { Relay r = new Relay(new Relay.Files() { public InputStream open(String n) throws IOException { return new FileInputStream(a[0] + "/" + n); } }); r.start(Integer.parseInt(a[1])); System.out.println("port " + r.port + " urls " + r.urls()); } }
